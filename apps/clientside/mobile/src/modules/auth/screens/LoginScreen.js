import {
	Image,
	KeyboardAvoidingView,
	Platform,
	SafeAreaView,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import LoginForm from '../components/LoginForm';

const loginBurgers = require('../../../../assets/login-burgers.png');

export default function LoginScreen() {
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
					<View style={styles.screen}>
						<LinearGradient
							colors={['#FB6065', '#EF1E34', '#EA0E21']}
							locations={[0, 0.7, 1]}
							start={{ x: 0, y: 0 }}
							end={{ x: 0, y: 1 }}
							style={styles.gradient}
						/>
						<Image
							accessible={false}
							source={loginBurgers}
							resizeMode="stretch"
							style={styles.burgerPhoto}
						/>
						<View style={styles.header}>
							<Text style={styles.brandName}>Foodgo</Text>
							<Text style={styles.subtitle}>Welcome back! Log in to continue</Text>
						</View>
						<LoginForm />
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#EF2A39',
	},
	keyboardView: {
		flex: 1,
	},
	content: {
		flexGrow: 1,
	},
	screen: {
		position: 'relative',
		flex: 1,
		width: '100%',
		maxWidth: 375,
		minHeight: 812,
		alignSelf: 'center',
		overflow: 'hidden',
		borderRadius: 30,
		paddingTop: 40,
		paddingHorizontal: 16,
		paddingBottom: 24,
		gap: 20,
		backgroundColor: '#EA0E21',
	},
	gradient: {
		...StyleSheet.absoluteFillObject,
	},
	burgerPhoto: {
		position: 'absolute',
		right: 0,
		bottom: 0,
		left: 0,
		width: '100%',
		height: 244,
	},
	header: {
		gap: 8,
		marginBottom: 113,
	},
	brandName: {
		color: '#FFFFFF',
		fontFamily: 'Lobster_400Regular',
		fontSize: 48,
		lineHeight: 58,
	},
	subtitle: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_400Regular',
		fontSize: 18,
		lineHeight: 26,
	},
});
