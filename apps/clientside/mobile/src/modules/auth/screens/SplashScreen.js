import { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen({ navigation }) {
	useEffect(() => {
		const timer = setTimeout(() => {
			navigation.replace('Welcome');
		}, 1400);

		return () => clearTimeout(timer);
	}, [navigation]);

	return (
		<SafeAreaView style={styles.safeArea}>
			<View style={styles.screen}>
				<View style={styles.topShape} />
				<View style={styles.bottomShape} />
				<View style={styles.brand}>
					<View style={styles.mark}>
						<Text style={styles.markText}>F</Text>
					</View>
					<Text style={styles.wordmark}>Foodgo</Text>
					<Text style={styles.tagline}>GOOD FOOD, GOOD MOOD</Text>
				</View>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#F7444F',
	},
	screen: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#F7444F',
		overflow: 'hidden',
	},
	topShape: {
		position: 'absolute',
		top: -180,
		right: -115,
		width: 340,
		height: 340,
		borderRadius: 170,
		backgroundColor: '#FFB342',
	},
	bottomShape: {
		position: 'absolute',
		bottom: -205,
		left: -80,
		width: 360,
		height: 360,
		borderRadius: 180,
		backgroundColor: '#E93845',
	},
	brand: {
		alignItems: 'center',
	},
	mark: {
		width: 76,
		height: 76,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 38,
		backgroundColor: '#FFFFFF',
	},
	markText: {
		color: '#F7444F',
		fontSize: 44,
		fontWeight: '900',
	},
	wordmark: {
		marginTop: 16,
		color: '#FFFFFF',
		fontSize: 38,
		fontWeight: '800',
		letterSpacing: 0.4,
	},
	tagline: {
		marginTop: 7,
		color: '#FFE7D6',
		fontSize: 11,
		fontWeight: '700',
		letterSpacing: 2,
	},
});
