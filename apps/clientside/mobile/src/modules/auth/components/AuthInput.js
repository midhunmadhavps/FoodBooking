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
		gap: 8,
	},
	label: {
		color: '#283D36',
		fontSize: 13,
		fontWeight: '700',
	},
	input: {
		height: 54,
		borderWidth: 1,
		borderColor: '#DFE6DD',
		borderRadius: 13,
		paddingHorizontal: 16,
		color: '#172923',
		backgroundColor: '#FFFFFF',
		fontSize: 15,
	},
});
