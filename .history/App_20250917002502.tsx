import React from 'react';
import { View, StyleSheet, TextInput, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  KeyboardProvider,
  KeyboardAwareScrollView,
  useKeyboardAnimation,
  type AnimatedValueListenerId,
} from 'react-native-keyboard-controller';

function Form(): JSX.Element {
  const insets = useSafeAreaInsets();
  const { progress, height } = useKeyboardAnimation();

  React.useEffect(() => {
    // Только лог, без setState — чтобы не вносить лаги
    const sub1: AnimatedValueListenerId = progress.addListener(() => { });
    const sub2: AnimatedValueListenerId = height.addListener(() => { });
    return () => {
      progress.removeListener(sub1);
      height.removeListener(sub2);
    };
  }, [progress, height]);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          padding: 16,
          paddingBottom: insets.bottom + 24,
        }}
        keyboardShouldPersistTaps="handled"
        bottomOffset={Platform.select({ ios: 16, android: 0 })} // Android: 0 — меньше пересчётов
      // overScrollMode="never"
      >
        <View style={{ height: 24 }} />
        <TextInput
          placeholder="Email"
          placeholderTextColor="#9aa0a6"
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#9aa0a6"
          style={styles.input}
          secureTextEntry
          autoComplete="password"
        />

        {Array.from({ length: 20 }).map((_, i) => (
          <TextInput
            key={i}
            placeholder={`Field ${i + 1}`}
            placeholderTextColor="#9aa0a6"
            style={styles.input}
          />
        ))}

        <View style={{ height: 100 }} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

export default function App(): JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
          <Form />
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0C',
  },
  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#2E2E33',
    marginBottom: 12,
    color: '#ffffff',
  },
});
