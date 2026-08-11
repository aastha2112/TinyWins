import { theme } from "@/constants/theme";
import { authService } from "@/services/authService";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";
import { useAppModal } from "@/context/ModalContext";

const Login = () => {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const {login} = useAuth()
  const { showSuccess, showError } = useAppModal()

  const handleLogin = async()=>{
    setLoading(true)
    try{
      const payload = {
        email: user.email,
        password: user.password
      }
      const data = await authService.login(payload)
      await login(data.access_token, data.user)
      showSuccess('Good to see you again. One small win at a time!', 'Welcome back!')
      router.push('/(tabs)/home')
    }catch (err){
      showError(err, 'Couldn\'t log you in')
      console.log(err, 'Login not working')
    }finally{
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <LinearGradient colors={["#FDE7E0", "#FEF3E2", theme.colors.background]} locations={[0, 0.4, 0.8]} style={styles.gradientTop} />
      <LinearGradient colors={[theme.colors.background, "#FEF3E2", "#FDE7E0"]} locations={[0.2, 0.6, 1]} style={styles.gradientBottom} />
      <View style={styles.container}>
        <Text style={styles.heading}>Welcome back</Text>
        <Text style={styles.subtitle}>Log in to your account</Text>

        <View style={styles.fields}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={user.email}
            placeholder="Email address"
            placeholderTextColor={theme.colors.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={(text)=>setUser({...user, email: text})}
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              value={user.password}
              placeholder="Enter your password"
              placeholderTextColor={theme.colors.textSecondary}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              onChangeText={(text)=>setUser({...user, password: text})}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
              <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={22} color={theme.colors.textSecondary} />
            </Pressable>
          </View>
        </View>

        <Pressable onPress={handleLogin} style={styles.button}>
          {loading ? <Text style={styles.buttonText}>...</Text> : <Text style={styles.buttonText}>Log in</Text>}
        </Pressable>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Link href={'/(auth)/Register'}>
            <Text style={styles.footerLink}>Create one</Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 250,
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 250,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 80,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.colors.textPrimary,
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    marginTop: 4,
    marginBottom: 32,
  },
  fields: {
    width: '100%',
    gap: 14,
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    width: '100%',
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.radii.md,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  passwordRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
  },
  eyeButton: {
    padding: 8,
    marginLeft: -44,
  },
  button: {
    width: '70%',
    backgroundColor: theme.colors.black,
    paddingVertical: 16,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 17,
    fontWeight: "600",
  },
  footer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
})
