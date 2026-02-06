import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { Link } from 'expo-router';
import { CRTOverlay } from '@/components/CRTOverlay';
import { GlitchText } from '@/components/GlitchText';
import { useAuth } from '@/hooks/useAuth';

export default function SignUp() {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await signUp(email.trim(), password, name.trim() || undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View className="flex-1 bg-background-dark">
      <CRTOverlay />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-center px-6">
        <View className="items-center mb-8">
          <Text className="text-primary text-xs font-mono tracking-[0.4em] uppercase">New Operator</Text>
          <GlitchText text="SIGN_UP" size="text-3xl" className="mt-2" />
          <Text className="text-white/60 text-xs mt-3 text-center">
            Create a node to sync your training across devices.
          </Text>
        </View>

        <View className="gap-4">
          <View>
            <Text className="text-[10px] text-primary font-mono uppercase mb-2">Display Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Liquid Runner"
              placeholderTextColor="#4b5563"
              className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white"
            />
          </View>
          <View>
            <Text className="text-[10px] text-primary font-mono uppercase mb-2">Email</Text>
            <TextInput
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              placeholder="you@domain.com"
              placeholderTextColor="#4b5563"
              className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white"
            />
          </View>
          <View>
            <Text className="text-[10px] text-primary font-mono uppercase mb-2">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="••••••••"
              placeholderTextColor="#4b5563"
              className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white"
            />
          </View>
          {error ? (
            <Text className="text-acid-pink text-xs font-mono">{error}</Text>
          ) : null}
          <Pressable
            onPress={handleSubmit}
            disabled={submitting}
            className="bg-primary rounded-xl py-4 items-center border border-primary/40 active:bg-primary/80">
            <Text className="text-black font-black tracking-widest text-sm">
              {submitting ? 'CREATING...' : 'CREATE ACCOUNT'}
            </Text>
          </Pressable>
          <Text className="text-white/40 text-xs text-center">
            Already synced?{' '}
            <Link href="/(auth)/sign-in" className="text-primary font-bold">
              Sign in
            </Link>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
