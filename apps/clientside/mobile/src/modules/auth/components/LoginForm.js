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
			<AuthInput
				autoCapitalize="none"
				keyboardType="email-address"
				label="Email address"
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
				<Text style={styles.submitText}>Sign in</Text>
				<Text style={styles.submitArrow}>→</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	form: {
		gap: 19,
	},
	forgotButton: {
		alignSelf: 'flex-end',
		marginTop: -7,
		paddingVertical: 2,
	},
	forgotText: {
		color: '#24745D',
		fontSize: 13,
		fontWeight: '700',
	},
	message: {
		color: '#8C5D29',
		fontSize: 13,
		lineHeight: 18,
		marginTop: -8,
	},
	submitButton: {
		minHeight: 56,
		borderRadius: 14,
		backgroundColor: '#176B54',
		alignItems: 'center',
		justifyContent: 'center',
		flexDirection: 'row',
		gap: 10,
		marginTop: 1,
	},
	pressed: {
		opacity: 0.86,
	},
	submitText: {
		color: '#FFFFFF',
		fontSize: 16,
		fontWeight: '700',
	},
	submitArrow: {
		color: '#C8F07B',
		fontSize: 20,
		lineHeight: 22,
	},
});
