import { CommonStyles } from "@/components/styles/CommonStyles";
import { authService } from "@/services/authService";
import { Ionicons } from "@expo/vector-icons";
import { Label, Link, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const {login} = useAuth()

  const handleLogin = async()=>{
    setLoading(true)
    try{
      const payload = {
        email: user.email,
        password: user.password
      }
      const data =  await authService.login(payload)
      await login(data.access_token, data.user)

      Alert.alert('Login Successful !!')
      router.push('/(tabs)/home')

    }catch (err){
      Alert.alert('Login Failed !!', String(err))
      console.log(err, 'Login not working')
    }finally{
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={CommonStyles.screenSafeView}>
      <View style={CommonStyles.screenViewContainer}>
        <Text style={CommonStyles.headingText}>Login Here!</Text>
        <Label>Email</Label>
        <TextInput style={CommonStyles.inputField} value={user.email} placeholder="Email" onChangeText={(text)=>setUser({...user, email: text})}/>
        <Label>Password</Label>
        <View style={styles.passwordRow}>
          <TextInput style={[CommonStyles.inputField, styles.passwordInput]} value={user.password} placeholder="Password" secureTextEntry={!showPassword} autoCapitalize="none" onChangeText={(text)=>setUser({...user, password: text})}/>
          <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
            <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={22} color="#8E8E93" />
          </Pressable>
        </View>
        <Pressable onPress={handleLogin} style={CommonStyles.button}>
          { loading ? <Text style={CommonStyles.buttonText}>...</Text>  :<Text style={CommonStyles.buttonText}>Login</Text>}
        </Pressable>
        <Text style={CommonStyles.normalText}>Not registered yet? <Link href={'/(auth)/Register'}>
        <Text style={[CommonStyles.normalText, { color: 'blue'}]}> Register Here</Text>
        </Link></Text>
      </View>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  passwordRow: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
  },
  eyeButton: {
    padding: 8,
    marginLeft: -40,
  },
});
