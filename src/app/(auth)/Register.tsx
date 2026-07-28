import { CommonStyles } from "@/components/styles/CommonStyles";
import { PASSWORD_RULES, isPasswordValid, validateEmail } from "@/utils/validation";
import { Ionicons } from "@expo/vector-icons";
import { Label, Link, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmed: "",
  });
  const router = useRouter();
  const {register} = useAuth()

  const passwordValid = isPasswordValid(user.password)
  const emailValid = user.email.length === 0 || validateEmail(user.email)
  const passwordsMatch = user.confirmed.length === 0 || user.password === user.confirmed
  const canSubmit = user.name.length > 0 && validateEmail(user.email) && passwordValid && user.password === user.confirmed

  const handleRegister = async()=>{
    setLoading(true)
    try{
      if(user.password !== user.confirmed){
        Alert.alert("Passwords don't match")
        return
      }
      if(!passwordValid){
        Alert.alert("Password doesn't meet the requirements")
        return
      }
      if(!validateEmail(user.email)){
        Alert.alert("Please enter a valid email address")
        return
      }
      await register(user.email, user.password, user.name)
      Alert.alert('Signup Successful !!')
      await router.push('/(tabs)/home')
    }catch (err){
      console.log(err, 'Register not working')
      Alert.alert('Signup Failed !!' , String(err))
    }finally{
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={CommonStyles.screenSafeView}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={CommonStyles.headingText}>Create Account</Text>
          <Text style={[CommonStyles.normalText, styles.subtitle]}>Start your tiny win journey</Text>

          <Label>Name</Label>
          <TextInput style={CommonStyles.inputField} value={user.name} placeholder="Full Name" onChangeText={(text)=>setUser({...user, name: text})} />

          <Label>Email</Label>
          <TextInput style={CommonStyles.inputField} value={user.email} placeholder="Email address" keyboardType="email-address" autoCapitalize="none" onChangeText={(text)=>setUser({...user, email: text})}/>
          {!emailValid && (
            <Text style={styles.hintError}>Please enter a valid email address</Text>
          )}

          <Label>Create Password</Label>
          <View style={styles.passwordRow}>
            <TextInput style={[CommonStyles.inputField, styles.passwordInput]} value={user.password} placeholder="Create Password" secureTextEntry={!showPassword} autoCapitalize="none" onChangeText={(text)=>setUser({...user, password: text})}/>
            <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
              <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={22} color="#8E8E93" />
            </Pressable>
          </View>
          {user.password.length > 0 && (
            <View style={styles.rulesContainer}>
              {PASSWORD_RULES.map((rule) => {
                const passed = rule.test(user.password)
                return (
                  <View key={rule.label} style={styles.ruleRow}>
                    <Ionicons name={passed ? "checkmark-circle" : "ellipse-outline"} size={16} color={passed ? "#4CD964" : "#C9C9C9"} />
                    <Text style={[styles.ruleText, passed && styles.rulePassed]}>{rule.label}</Text>
                  </View>
                )
              })}
            </View>
          )}

          <Label>Confirm Password</Label>
          <View style={styles.passwordRow}>
            <TextInput style={[CommonStyles.inputField, styles.passwordInput]} value={user.confirmed} placeholder="Confirm Password" secureTextEntry={!showConfirm} autoCapitalize="none" onChangeText={(text)=>setUser({...user, confirmed: text})}/>
            <Pressable onPress={() => setShowConfirm(!showConfirm)} style={styles.eyeButton}>
              <Ionicons name={showConfirm ? "eye-off-outline" : "eye-outline"} size={22} color="#8E8E93" />
            </Pressable>
          </View>
          {!passwordsMatch && (
            <Text style={styles.hintError}>Passwords don't match</Text>
          )}

          <Pressable onPress={handleRegister} disabled={!canSubmit} style={[CommonStyles.button, styles.registerBtn, !canSubmit && styles.btnDisabled]}>
            {loading ? <Text style={CommonStyles.buttonText}>...</Text>: <Text style={CommonStyles.buttonText}>Register</Text>}
          </Pressable>

          <Text style={CommonStyles.normalText}>Already have an account? <Link href={'/(auth)/Login'}>
          <Text style={[CommonStyles.normalText, {color: 'blue'}]}> Login Here</Text>
          </Link></Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  subtitle: {
    marginBottom: 16,
  },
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
  rulesContainer: {
    width: '80%',
    gap: 4,
    marginTop: 2,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ruleText: {
    fontSize: 13,
    color: '#8E8E93',
  },
  rulePassed: {
    color: '#4CD964',
  },
  hintError: {
    width: '80%',
    fontSize: 13,
    color: '#E33',
    marginTop: -4,
  },
  registerBtn: {
    marginTop: 12,
  },
  btnDisabled: {
    opacity: 0.5,
  },
})
