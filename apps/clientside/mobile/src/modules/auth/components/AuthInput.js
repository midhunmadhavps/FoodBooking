import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function AuthInput({
	label,
	value,
	onChangeText,
	placeholder,
	keyboardType = 'default',
	secureTextEntry = false,
	autoCapitalize = 'none',
	textContentType,
}) {
	return (
		<View style={styles.field}>
			<Text style={styles.label}>{label}</Text>
			<TextInput
				accessibilityLabel={label}
				autoCapitalize={autoCapitalize}
				autoCorrect={false}
				keyboardType={keyboardType}
				placeholder={placeholder}
				placeholderTextColor="#A9A1A1"
				returnKeyType="next"
				secureTextEntry={secureTextEntry}
				style={styles.input}
				textContentType={textContentType}
				value={value}
				onChangeText={onChangeText}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	field: {
		gap: 6,
	},
	label: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_500Medium',
		fontSize: 14,
	},
	input: {
		height: 52,
		borderRadius: 16,
		paddingHorizontal: 16,
		color: '#3C2F2F',
		backgroundColor: '#FFFFFF',
		fontFamily: 'Poppins_400Regular',
		fontSize: 14,
	},
});
