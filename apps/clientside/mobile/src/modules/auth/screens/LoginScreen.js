import { KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import LoginForm from '../components/LoginForm';

export default function LoginScreen({ onBack }) {
	return (
		<SafeAreaView style={styles.safeArea}>
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : undefined}
				style={styles.keyboardView}
			>
				<ScrollView
					contentContainerStyle={styles.content}
					keyboardShouldPersistTaps="handled"
					showsVerticalScrollIndicator={false}
				>
					<View style={styles.topBar}>
						<Pressable accessibilityRole="button" style={styles.backButton} onPress={onBack}>
							<Text style={styles.backArrow}>‹</Text>
						</Pressable>
						<View style={styles.brandRow}>
							<View style={styles.brandMark}>
								<View style={styles.brandMarkDot} />
							</View>
							<Text style={styles.brandName}>WAYPOINT</Text>
						</View>
						<View style={styles.topBarSpacer} />
					</View>

					<View style={styles.heading}>
						<Text style={styles.eyebrow}>WELCOME BACK</Text>
						<Text style={styles.title}>Good to see{ '\n' }you again.</Text>
						<Text style={styles.subtitle}>Sign in to pick up right where you left off.</Text>
					</View>

					<LoginForm />

					<Text style={styles.accessNote}>Need access? Ask your team administrator.</Text>
					<Text style={styles.footnote}>Your location is always shared on your terms.</Text>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#F5F7F1',
	},
	keyboardView: {
		flex: 1,
	},
	content: {
		flexGrow: 1,
		paddingHorizontal: 24,
		paddingTop: 9,
		paddingBottom: 24,
	},
	topBar: {
		height: 44,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	backButton: {
		width: 40,
		height: 40,
		borderRadius: 13,
		backgroundColor: '#E8EEE5',
		justifyContent: 'center',
		alignItems: 'center',
	},
	backArrow: {
		color: '#264237',
		fontSize: 31,
		lineHeight: 34,
		marginTop: -4,
	},
	brandRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	brandMark: {
		width: 25,
		height: 25,
		borderWidth: 2,
		borderColor: '#24745D',
		borderRadius: 9,
		alignItems: 'center',
		justifyContent: 'center',
		transform: [{ rotate: '45deg' }],
	},
	brandMarkDot: {
		width: 7,
		height: 7,
		borderRadius: 4,
		backgroundColor: '#E1775C',
	},
	brandName: {
		color: '#214137',
		fontSize: 11,
		fontWeight: '800',
		letterSpacing: 1.3,
	},
	topBarSpacer: {
		width: 40,
	},
	heading: {
		marginTop: 35,
		marginBottom: 29,
	},
	eyebrow: {
		color: '#24745D',
		fontSize: 10,
		fontWeight: '800',
		letterSpacing: 1.7,
		marginBottom: 10,
	},
	title: {
		color: '#17382E',
		fontSize: 34,
		lineHeight: 39,
		fontWeight: '700',
	},
	subtitle: {
		color: '#718078',
		fontSize: 14,
		lineHeight: 20,
		marginTop: 10,
	},
	accessNote: {
		color: '#24745D',
		fontSize: 13,
		fontWeight: '700',
		textAlign: 'center',
		marginTop: 27,
	},
	footnote: {
		color: '#87938C',
		fontSize: 11,
		textAlign: 'center',
		marginTop: 'auto',
		paddingTop: 16,
	},
});
