import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

function BrandMark() {
	return (
		<View style={styles.logoTile}>
			<View style={styles.peopleIcon}>
				<View style={styles.personHead} />
				<View style={styles.personBody} />
				<View style={styles.personHeadSide} />
				<View style={styles.personBodySide} />
			</View>
		</View>
	);
}

export default function WelcomeScreen({ navigation }) {
	return (
		<SafeAreaView style={styles.safeArea}>
			<ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
				<View style={styles.screen}>
					<View style={styles.topShape} />
					<View style={styles.sideShape} />
					<View style={styles.mainContent}>
						<BrandMark />
						<Text style={styles.brandName}>DJ SOLUTIONS</Text>
						<Text style={styles.title}>Welcome to your team workspace</Text>
						<Text style={styles.description}>
							Manage clients, employees, HR, privileges and managers from anywhere.
						</Text>
					</View>
					<View style={styles.actions}>
						<Pressable
							accessibilityRole="button"
							style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
							onPress={() => navigation.navigate('Login')}
						>
							<Text style={styles.primaryButtonText}>Get started</Text>
						</Pressable>
						<Pressable
							accessibilityRole="button"
							style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
							onPress={() => navigation.navigate('Login')}
						>
							<Text style={styles.secondaryButtonText}>I already have an account</Text>
						</Pressable>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#1D4ED8',
	},
	scrollContent: {
		flexGrow: 1,
	},
	screen: {
		position: 'relative',
		width: '100%',
		maxWidth: 390,
		minHeight: 844,
		alignSelf: 'center',
		flex: 1,
		backgroundColor: '#1D4ED8',
		overflow: 'hidden',
	},
	topShape: {
		position: 'absolute',
		top: -90,
		right: -90,
		width: 280,
		height: 280,
		borderRadius: 140,
		backgroundColor: '#2563EB',
	},
	sideShape: {
		position: 'absolute',
		top: 150,
		left: -110,
		width: 220,
		height: 220,
		borderRadius: 110,
		backgroundColor: '#1E40AF',
	},
	mainContent: {
		position: 'relative',
		flex: 1,
		alignItems: 'center',
		paddingHorizontal: 32,
		paddingTop: 72,
	},
	logoTile: {
		width: 96,
		height: 96,
		borderRadius: 28,
		backgroundColor: '#FFFFFF',
		alignItems: 'center',
		justifyContent: 'center',
	},
	peopleIcon: {
		width: 52,
		height: 52,
		position: 'relative',
	},
	personHead: {
		position: 'absolute',
		top: 4,
		left: 13,
		width: 15,
		height: 15,
		borderRadius: 8,
		backgroundColor: '#1D4ED8',
	},
	personBody: {
		position: 'absolute',
		left: 5,
		bottom: 2,
		width: 32,
		height: 17,
		borderWidth: 3,
		borderBottomWidth: 0,
		borderColor: '#1D4ED8',
		borderTopLeftRadius: 18,
		borderTopRightRadius: 18,
	},
	personHeadSide: {
		position: 'absolute',
		top: 7,
		right: 4,
		width: 13,
		height: 13,
		borderRadius: 7,
		backgroundColor: '#1D4ED8',
	},
	personBodySide: {
		position: 'absolute',
		right: 0,
		bottom: 2,
		width: 18,
		height: 17,
		borderWidth: 3,
		borderBottomWidth: 0,
		borderColor: '#1D4ED8',
		borderTopLeftRadius: 12,
		borderTopRightRadius: 12,
	},
	brandName: {
		marginTop: 20,
		color: '#FFFFFF',
		fontSize: 22,
		fontWeight: '700',
	},
	title: {
		marginTop: 120,
		marginBottom: 16,
		color: '#FFFFFF',
		fontSize: 36,
		lineHeight: 41,
		fontWeight: '700',
		textAlign: 'center',
	},
	description: {
		maxWidth: 300,
		color: '#DBEAFE',
		fontSize: 16,
		lineHeight: 24,
		textAlign: 'center',
	},
	actions: {
		position: 'relative',
		gap: 12,
		paddingHorizontal: 28,
		paddingBottom: 48,
	},
	primaryButton: {
		height: 52,
		borderRadius: 12,
		backgroundColor: '#FFFFFF',
		alignItems: 'center',
		justifyContent: 'center',
	},
	primaryButtonText: {
		color: '#1D4ED8',
		fontSize: 16,
		fontWeight: '600',
	},
	secondaryButton: {
		height: 52,
		borderWidth: 2,
		borderColor: '#FFFFFF',
		borderRadius: 12,
		backgroundColor: 'transparent',
		alignItems: 'center',
		justifyContent: 'center',
	},
	secondaryButtonText: {
		color: '#FFFFFF',
		fontSize: 16,
		fontWeight: '600',
	},
	pressed: {
		opacity: 0.82,
	},
});
