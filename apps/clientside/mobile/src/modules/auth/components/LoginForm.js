import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AuthInput from './AuthInput';

export default function LoginForm() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState('');

	const handleSubmit = () => {
		if (!email.trim() || !password) {
			setMessage('Enter your email and password to continue.');
			return;
		}

		if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
			setMessage('Enter a valid email address.');
			return;
		}

		setMessage('The sign-in service is not connected yet.');
	};

	return (
		<View style={styles.form}>
			<View style={styles.fields}>
				<AuthInput
					autoCapitalize="none"
					keyboardType="email-address"
					label="Email"
					placeholder="you@example.com"
					textContentType="emailAddress"
					value={email}
					onChangeText={(value) => {
						setEmail(value);
						setMessage('');
					}}
				/>
				<AuthInput
					label="Password"
					placeholder="Enter your password"
					secureTextEntry
					textContentType="password"
					value={password}
					onChangeText={(value) => {
						setPassword(value);
						setMessage('');
					}}
				/>
			</View>
			<Pressable
				accessibilityRole="button"
				style={styles.forgotButton}
				onPress={() => setMessage('Password recovery will be available soon.')}
			>
				<Text style={styles.forgotText}>Forgot password?</Text>
			</Pressable>
			{message ? <Text style={styles.message}>{message}</Text> : null}
			<Pressable
				accessibilityRole="button"
				style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}
				onPress={handleSubmit}
			>
				<Text style={styles.submitText}>Log in</Text>
			</Pressable>
			<View style={styles.registerRow}>
				<Text style={styles.registerPrompt}>Don&apos;t have an account? </Text>
				<Pressable
					accessibilityRole="button"
					onPress={() => setMessage('Registration will be available soon.')}
				>
					<Text style={styles.registerLink}>Register</Text>
				</Pressable>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	form: {
		gap: 8,
	},
	fields: {
		gap: 12,
	},
	forgotButton: {
		alignSelf: 'flex-end',
		minHeight: 20,
		justifyContent: 'center',
	},
	forgotText: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_500Medium',
		fontSize: 13,
	},
	message: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_400Regular',
		fontSize: 13,
		lineHeight: 18,
	},
	submitButton: {
		height: 56,
		borderRadius: 28,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#FFFFFF',
	},
	submitText: {
		color: '#EF2A39',
		fontFamily: 'Poppins_600SemiBold',
		fontSize: 16,
	},
	registerRow: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		minHeight: 28,
	},
	registerPrompt: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_400Regular',
		fontSize: 13,
	},
	registerLink: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_700Bold',
		fontSize: 13,
	},
	pressed: {
		opacity: 0.84,
	},
});
