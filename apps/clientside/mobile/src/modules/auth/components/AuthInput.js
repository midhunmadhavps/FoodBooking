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
				placeholderTextColor="#8A958D"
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
		color: '#0F172A',
		fontSize: 14,
		fontWeight: '700',
	},
	input: {
		height: 48,
		borderWidth: 1,
		borderColor: '#94A3B8',
		borderRadius: 10,
		paddingHorizontal: 14,
		color: '#0F172A',
		backgroundColor: '#FFFFFF',
		fontSize: 15,
	},
});
