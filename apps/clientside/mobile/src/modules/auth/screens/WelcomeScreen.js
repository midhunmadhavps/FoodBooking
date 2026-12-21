import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

function MapArtwork() {
	return (
		<View style={styles.mapFrame}>
			<View style={styles.mapCanvas}>
				<View style={[styles.road, styles.roadOne]} />
				<View style={[styles.road, styles.roadTwo]} />
				<View style={[styles.road, styles.roadThree]} />
				<View style={[styles.road, styles.roadFour]} />
				<View style={styles.park} />
				<View style={styles.route} />
				<View style={styles.pinOuter}>
					<View style={styles.pinInner} />
				</View>
				<View style={styles.mapLabel}>
					<View style={styles.liveDot} />
					<Text style={styles.mapLabelText}>LIVE LOCATION</Text>
				</View>
				<View style={styles.locationCard}>
					<View style={styles.locationIcon}>
						<View style={styles.locationIconDot} />
					</View>
					<View>
						<Text style={styles.locationTitle}>Your people, in view</Text>
						<Text style={styles.locationSubtitle}>Updated just now</Text>
					</View>
					<View style={styles.cardSignal}>
						<View style={styles.signalBarShort} />
						<View style={styles.signalBarMedium} />
						<View style={styles.signalBarTall} />
					</View>
				</View>
			</View>
		</View>
	);
}

export default function WelcomeScreen({ onContinue }) {
	return (
		<SafeAreaView style={styles.safeArea}>
			<ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
				<View style={styles.brandRow}>
					<View style={styles.brandMark}>
						<View style={styles.brandMarkDot} />
					</View>
					<Text style={styles.brandName}>WAYPOINT</Text>
					<Text style={styles.brandCaption}>GPS, made human</Text>
				</View>

				<MapArtwork />

				<View style={styles.copy}>
					<Text style={styles.eyebrow}>STAY CLOSE, GO FAR</Text>
					<Text style={styles.title}>A little more{ '\n' }peace of mind.</Text>
					<Text style={styles.description}>
						See the people who matter, know they’re safe, and spend less time wondering.
					</Text>
				</View>

				<View style={styles.actions}>
					<Pressable
						accessibilityRole="button"
						style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
						onPress={onContinue}
					>
						<Text style={styles.primaryButtonText}>Get started</Text>
						<Text style={styles.primaryButtonArrow}>→</Text>
					</Pressable>
					<Pressable accessibilityRole="button" style={styles.secondaryButton} onPress={onContinue}>
						<Text style={styles.secondaryButtonText}>I already have an account</Text>
					</Pressable>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#102E29',
	},
	content: {
		flexGrow: 1,
		paddingHorizontal: 24,
		paddingTop: 12,
		paddingBottom: 20,
		backgroundColor: '#102E29',
	},
	brandRow: {
		minHeight: 42,
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 18,
	},
	brandMark: {
		width: 30,
		height: 30,
		borderWidth: 2,
		borderColor: '#C8F07B',
		borderRadius: 10,
		alignItems: 'center',
		justifyContent: 'center',
		transform: [{ rotate: '45deg' }],
		marginRight: 10,
	},
	brandMarkDot: {
		width: 8,
		height: 8,
		borderRadius: 4,
		backgroundColor: '#C8F07B',
	},
	brandName: {
		color: '#FFFFFF',
		fontSize: 13,
		fontWeight: '800',
		letterSpacing: 1.6,
	},
	brandCaption: {
		color: '#9BB3A8',
		fontSize: 11,
		marginLeft: 'auto',
	},
	mapFrame: {
		height: 242,
		borderRadius: 24,
		overflow: 'hidden',
		borderWidth: 1,
		borderColor: '#395A4F',
	},
	mapCanvas: {
		flex: 1,
		overflow: 'hidden',
		backgroundColor: '#DDE9D7',
	},
	road: {
		position: 'absolute',
		height: 14,
		borderRadius: 10,
		backgroundColor: '#F9F6E9',
	},
	roadOne: {
		width: 360,
		top: 52,
		left: -48,
		transform: [{ rotate: '-22deg' }],
	},
	roadTwo: {
		width: 330,
		top: 150,
		left: -38,
		transform: [{ rotate: '23deg' }],
	},
	roadThree: {
		width: 260,
		top: 93,
		right: -80,
		transform: [{ rotate: '68deg' }],
	},
	roadFour: {
		width: 220,
		top: 48,
		left: 60,
		transform: [{ rotate: '70deg' }],
	},
	park: {
		position: 'absolute',
		width: 135,
		height: 95,
		top: 25,
		right: 12,
		borderRadius: 30,
		backgroundColor: '#B9D7AE',
		transform: [{ rotate: '-13deg' }],
	},
	route: {
		position: 'absolute',
		left: '28%',
		top: '31%',
		width: '48%',
		height: '36%',
		borderTopWidth: 3,
		borderRightWidth: 3,
		borderColor: '#E1775C',
		borderTopRightRadius: 45,
		transform: [{ rotate: '17deg' }],
	},
	pinOuter: {
		position: 'absolute',
		left: '53%',
		top: '36%',
		width: 45,
		height: 45,
		borderRadius: 23,
		backgroundColor: 'rgba(225, 119, 92, 0.22)',
		alignItems: 'center',
		justifyContent: 'center',
	},
	pinInner: {
		width: 17,
		height: 17,
		borderRadius: 9,
		backgroundColor: '#E1775C',
		borderWidth: 4,
		borderColor: '#FFFFFF',
	},
	mapLabel: {
		position: 'absolute',
		top: 14,
		left: 14,
		height: 29,
		paddingHorizontal: 10,
		borderRadius: 15,
		backgroundColor: '#FFFFFF',
		alignItems: 'center',
		flexDirection: 'row',
		gap: 6,
	},
	liveDot: {
		width: 7,
		height: 7,
		borderRadius: 4,
		backgroundColor: '#E1775C',
	},
	mapLabelText: {
		color: '#314B3E',
		fontSize: 9,
		fontWeight: '800',
		letterSpacing: 0.8,
	},
	locationCard: {
		position: 'absolute',
		right: 12,
		bottom: 12,
		left: 12,
		minHeight: 61,
		paddingHorizontal: 12,
		borderRadius: 15,
		backgroundColor: '#FFFFFF',
		flexDirection: 'row',
		alignItems: 'center',
	},
	locationIcon: {
		width: 34,
		height: 34,
		borderRadius: 12,
		backgroundColor: '#E9F3E2',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 10,
	},
	locationIconDot: {
		width: 11,
		height: 11,
		borderRadius: 6,
		borderWidth: 3,
		borderColor: '#24745D',
	},
	locationTitle: {
		color: '#1D352D',
		fontSize: 12,
		fontWeight: '700',
	},
	locationSubtitle: {
		color: '#829087',
		fontSize: 10,
		marginTop: 3,
	},
	cardSignal: {
		height: 15,
		flexDirection: 'row',
		alignItems: 'flex-end',
		gap: 2,
		marginLeft: 'auto',
		marginRight: 2,
	},
	signalBarShort: {
		width: 3,
		height: 6,
		borderRadius: 2,
		backgroundColor: '#81B498',
	},
	signalBarMedium: {
		width: 3,
		height: 10,
		borderRadius: 2,
		backgroundColor: '#81B498',
	},
	signalBarTall: {
		width: 3,
		height: 14,
		borderRadius: 2,
		backgroundColor: '#24745D',
	},
	copy: {
		paddingTop: 23,
	},
	eyebrow: {
		color: '#C8F07B',
		fontSize: 10,
		fontWeight: '800',
		letterSpacing: 1.8,
		marginBottom: 10,
	},
	title: {
		color: '#FFFFFF',
		fontSize: 34,
		lineHeight: 38,
		fontWeight: '700',
	},
	description: {
		color: '#B1C4B9',
		fontSize: 14,
		lineHeight: 21,
		marginTop: 9,
		maxWidth: 330,
	},
	actions: {
		gap: 7,
		marginTop: 'auto',
		paddingTop: 22,
	},
	primaryButton: {
		minHeight: 56,
		paddingHorizontal: 20,
		borderRadius: 14,
		backgroundColor: '#C8F07B',
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 10,
	},
	primaryButtonText: {
		color: '#183A30',
		fontSize: 16,
		fontWeight: '800',
	},
	primaryButtonArrow: {
		color: '#183A30',
		fontSize: 20,
		lineHeight: 22,
	},
	secondaryButton: {
		minHeight: 46,
		alignItems: 'center',
		justifyContent: 'center',
	},
	secondaryButtonText: {
		color: '#E1EAE3',
		fontSize: 13,
		fontWeight: '600',
	},
	pressed: {
		opacity: 0.82,
	},
});
