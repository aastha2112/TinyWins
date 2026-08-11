import { theme } from "@/constants/theme";
import { getPasswordHint, isPasswordValid, validateEmail } from "@/utils/validation";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";
import { useAppModal } from "@/context/ModalContext";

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
  const { showSuccess, showError } = useAppModal()

  const hint = getPasswordHint(user.password)
  const emailValid = user.email.length === 0 || validateEmail(user.email)
  const passwordsMatch = user.confirmed.length === 0 || user.password === user.confirmed
  const canSubmit = user.name.length > 0 && validateEmail(user.email) && isPasswordValid(user.password) && user.password === user.confirmed

  const handleRegister = async()=>{
    setLoading(true)
    try{
      if(user.password !== user.confirmed){
        showError('Please make sure both passwords are the same.', 'Passwords don\'t match')
        return
      }
      if(!isPasswordValid(user.password)){
        showError('Your password needs a few more elements to keep your account safe.', 'Password needs work')
        return
      }
      if(!validateEmail(user.email)){
        showError('Please double-check the email address you entered.', 'Invalid email')
        return
      }
      await register(user.email, user.password, user.name)
      showSuccess('Welcome aboard! Your tiny wins journey starts now.', 'Account created')
      await router.push('/(tabs)/home')
    }catch (err){
      console.log(err, 'Register not working')
      showError(err, 'Couldn\'t create your account')
    }finally{
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <LinearGradient colors={["#FDE7E0", "#FEF3E2", theme.colors.background]} locations={[0, 0.4, 0.8]} style={styles.gradientTop} />
      <LinearGradient colors={[theme.colors.background, "#FEF3E2", "#FDE7E0"]} locations={[0.2, 0.6, 1]} style={styles.gradientBottom} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subtitle}>Start your tiny win journey</Text>

          <View style={styles.fields}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              value={user.name}
              placeholder="Full Name"
              placeholderTextColor={theme.colors.textSecondary}
              onChangeText={(text)=>setUser({...user, name: text})}
            />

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
            {!emailValid && (
              <Text style={styles.hintError}>Please enter a valid email</Text>
            )}

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                style={[styles.input, styles.passwordInput]}
                value={user.password}
                placeholder="Create a password"
                placeholderTextColor={theme.colors.textSecondary}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                onChangeText={(text)=>setUser({...user, password: text})}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={22} color={theme.colors.textSecondary} />
              </Pressable>
            </View>
            {hint.text && (
              <View style={styles.hintRow}>
                <Ionicons name={hint.passed ? "checkmark-circle" : "alert-circle"} size={14} color={hint.passed ? "#4CD964" : theme.colors.textSecondary} />
                <Text style={[styles.hintText, hint.passed && styles.hintPassed]}>{hint.text}</Text>
              </View>
            )}

            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                style={[styles.input, styles.passwordInput]}
                value={user.confirmed}
                placeholder="Re-enter password"
                placeholderTextColor={theme.colors.textSecondary}
                secureTextEntry={!showConfirm}
                autoCapitalize="none"
                onChangeText={(text)=>setUser({...user, confirmed: text})}
              />
              <Pressable onPress={() => setShowConfirm(!showConfirm)} style={styles.eyeButton}>
                <Ionicons name={showConfirm ? "eye-off-outline" : "eye-outline"} size={22} color={theme.colors.textSecondary} />
              </Pressable>
            </View>
            {!passwordsMatch && (
              <Text style={styles.hintError}>Passwords don't match</Text>
            )}
          </View>

          <Pressable onPress={handleRegister} disabled={!canSubmit} style={styles.button}>
            {loading ? <Text style={styles.buttonText}>...</Text> : <Text style={styles.buttonText}>Create account</Text>}
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href={'/(auth)/Login'}>
              <Text style={styles.footerLink}>Log in</Text>
            </Link>
          </View>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;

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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 60,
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
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -6,
  },
  hintText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  hintPassed: {
    color: '#4CD964',
  },
  hintError: {
    fontSize: 13,
    color: '#C97A7A',
    marginTop: -6,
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
