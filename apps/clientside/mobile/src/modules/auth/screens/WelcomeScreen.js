import { Image, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const burgerPhoto = require('../../../../assets/burger-photo.png');

export default function WelcomeScreen({ navigation }) {
	return (
		<SafeAreaView style={styles.safeArea}>
			<View style={styles.screen}>
				<Image
					accessible={false}
					source={burgerPhoto}
					resizeMode="cover"
					style={styles.burgerPhoto}
				/>
				<Text style={styles.headline}>Are{'\n'}You{'\n'}Hungry?</Text>
				<Pressable
					accessibilityRole="button"
					style={({ pressed }) => [styles.getStarted, pressed && styles.pressed]}
					onPress={() => navigation.navigate('Login')}
				>
					<View style={styles.arrowCircle}>
						<Text style={styles.arrow}>→</Text>
					</View>
					<Text style={styles.getStartedText}>Get Started</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#EF2A39',
	},
	screen: {
		position: 'relative',
		flex: 1,
		width: '100%',
		maxWidth: 375,
		alignSelf: 'center',
		overflow: 'hidden',
		backgroundColor: '#EF2A39',
	},
	burgerPhoto: {
		position: 'absolute',
		top: '-52%',
		left: '-27%',
		width: '145%',
		height: '156%',
		opacity: 0.36,
	},
	headline: {
		position: 'absolute',
		top: '52.2%',
		left: 40,
		width: 236,
		color: '#FFFFFF',
		fontFamily: 'Poppins_700Bold',
		fontSize: 54,
		lineHeight: 59.4,
	},
	getStarted: {
		position: 'absolute',
		right: 32,
		bottom: 32,
		left: 32,
		height: 62,
		borderRadius: 31,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#FFFFFF',
	},
	arrowCircle: {
		position: 'absolute',
		left: 9,
		width: 44,
		height: 44,
		borderRadius: 22,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#EF2A39',
	},
	arrow: {
		color: '#FFFFFF',
		fontFamily: 'Poppins_600SemiBold',
		fontSize: 24,
		lineHeight: 28,
	},
	getStartedText: {
		color: '#EF2A39',
		fontFamily: 'Poppins_600SemiBold',
		fontSize: 16,
	},
	pressed: {
		opacity: 0.84,
	},
});
