import { useMemo, useState } from 'react';
import {
	Pressable,
	SafeAreaView,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	View,
} from 'react-native';

const categories = ['All', 'Burgers', 'Pizza', 'Rice', 'Pasta'];

const dishes = [
	{ name: 'Chicken Burger', category: 'Burgers', detail: 'Grilled chicken, house sauce', price: '$8.50', color: '#FFE0B8', rating: '4.9' },
	{ name: 'Margherita Pizza', category: 'Pizza', detail: 'Tomato, mozzarella, basil', price: '$10.00', color: '#FFE4D9', rating: '4.8' },
	{ name: 'Chicken Biryani', category: 'Rice', detail: 'Aromatic rice, tender chicken', price: '$11.50', color: '#F8E7B9', rating: '4.9' },
	{ name: 'Pasta Alfredo', category: 'Pasta', detail: 'Creamy sauce, parmesan', price: '$9.25', color: '#F4E2D6', rating: '4.7' },
];

function DishArtwork({ color }) {
	return (
		<View style={[styles.dishArtwork, { backgroundColor: color }]}>
			<View style={styles.plate}>
				<View style={styles.bunTop}>
					<View style={styles.seed} />
					<View style={[styles.seed, styles.secondSeed]} />
				</View>
				<View style={styles.lettuce} />
				<View style={styles.patty} />
				<View style={styles.bunBottom} />
			</View>
		</View>
	);
}

export default function HomeScreen() {
	const [search, setSearch] = useState('');
	const [selectedCategory, setSelectedCategory] = useState('All');
	const [cartCount, setCartCount] = useState(0);

	const visibleDishes = useMemo(() => {
		const query = search.trim().toLowerCase();
		return dishes.filter((dish) => {
			const matchesCategory =
				selectedCategory === 'All' || dish.category === selectedCategory;
			const matchesSearch =
				!query ||
				dish.name.toLowerCase().includes(query) ||
				dish.detail.toLowerCase().includes(query);

			return matchesCategory && matchesSearch;
		});
	}, [search, selectedCategory]);

	return (
		<SafeAreaView style={styles.safeArea}>
			<ScrollView
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
				<View style={styles.header}>
					<View>
						<Text style={styles.eyebrow}>DELIVERING TO</Text>
						<Text style={styles.location}>Home · Downtown</Text>
					</View>
					<View style={styles.cartPill}>
						<Text style={styles.cartLabel}>Cart</Text>
						<Text style={styles.cartCount}>{cartCount}</Text>
					</View>
				</View>

				<Text style={styles.title}>What would you{'\n'}like to eat?</Text>

				<View style={styles.searchBox}>
					<Text style={styles.searchIcon}>Search</Text>
					<TextInput
						accessibilityLabel="Search dishes"
						placeholder="Find your favorite food"
						placeholderTextColor="#A3948B"
						returnKeyType="search"
						style={styles.searchInput}
						value={search}
						onChangeText={setSearch}
					/>
				</View>

				<ScrollView
					horizontal
					contentContainerStyle={styles.categoryList}
					showsHorizontalScrollIndicator={false}
				>
					{categories.map((category) => {
						const selected = category === selectedCategory;
						return (
							<Pressable
								key={category}
								accessibilityRole="button"
								accessibilityState={{ selected }}
								style={[styles.categoryChip, selected && styles.categoryChipSelected]}
								onPress={() => setSelectedCategory(category)}
							>
								<Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
									{category}
								</Text>
							</Pressable>
						);
					})}
				</ScrollView>

				<View style={styles.promo}>
					<View style={styles.promoCopy}>
						<Text style={styles.promoEyebrow}>TODAY'S SPECIAL</Text>
						<Text style={styles.promoTitle}>A little treat,{'\n'}just for you</Text>
						<Text style={styles.promoDetail}>Fresh picks made with love.</Text>
					</View>
					<View style={styles.promoBadge}>
						<Text style={styles.promoBadgeTop}>20%</Text>
						<Text style={styles.promoBadgeBottom}>OFF</Text>
					</View>
				</View>

				<View style={styles.sectionHeading}>
					<Text style={styles.sectionTitle}>Popular near you</Text>
					<Text style={styles.resultCount}>{visibleDishes.length} items</Text>
				</View>

				<View style={styles.dishList}>
					{visibleDishes.map((dish) => (
						<View
							key={dish.name}
							style={styles.dishCard}
						>
							<DishArtwork color={dish.color} />
							<View style={styles.dishInfo}>
								<Text style={styles.dishName}>{dish.name}</Text>
								<Text style={styles.dishDetail}>{dish.detail}</Text>
								<View style={styles.dishMeta}>
									<Text style={styles.dishPrice}>{dish.price}</Text>
									<Text style={styles.dishRating}>★ {dish.rating}</Text>
								</View>
							</View>
							<Pressable
								accessibilityRole="button"
								accessibilityLabel={`Add ${dish.name} to cart`}
								style={styles.addButton}
								onPress={() => setCartCount((count) => count + 1)}
							>
								<Text style={styles.addButtonText}>+</Text>
							</Pressable>
						</View>
					))}
					{visibleDishes.length === 0 ? (
						<Text style={styles.emptyState}>No dishes found. Try another search.</Text>
					) : null}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: '#FFF9F2',
	},
	content: {
		width: '100%',
		maxWidth: 430,
		alignSelf: 'center',
		paddingHorizontal: 22,
		paddingTop: 18,
		paddingBottom: 32,
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	eyebrow: {
		color: '#9B8B80',
		fontSize: 10,
		fontWeight: '700',
		letterSpacing: 1.3,
	},
	location: {
		marginTop: 5,
		color: '#30231F',
		fontSize: 15,
		fontWeight: '700',
	},
	cartPill: {
		minHeight: 40,
		paddingHorizontal: 13,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		borderRadius: 20,
		backgroundColor: '#FCE5DF',
	},
	cartLabel: {
		color: '#7A675D',
		fontSize: 12,
		fontWeight: '700',
	},
	cartCount: {
		color: '#F7444F',
		fontSize: 15,
		fontWeight: '800',
	},
	title: {
		marginTop: 28,
		color: '#30231F',
		fontSize: 30,
		lineHeight: 36,
		fontWeight: '800',
	},
	searchBox: {
		height: 52,
		marginTop: 22,
		paddingHorizontal: 14,
		flexDirection: 'row',
		alignItems: 'center',
		borderRadius: 15,
		backgroundColor: '#F2EAE2',
	},
	searchIcon: {
		color: '#F7444F',
		fontSize: 12,
		fontWeight: '700',
	},
	searchInput: {
		flex: 1,
		marginLeft: 12,
		color: '#30231F',
		fontSize: 14,
	},
	categoryList: {
		gap: 9,
		paddingVertical: 20,
	},
	categoryChip: {
		paddingHorizontal: 18,
		paddingVertical: 10,
		borderRadius: 18,
		backgroundColor: '#F2EAE2',
	},
	categoryChipSelected: {
		backgroundColor: '#F7444F',
	},
	categoryText: {
		color: '#75645A',
		fontSize: 13,
		fontWeight: '600',
	},
	categoryTextSelected: {
		color: '#FFFFFF',
	},
	promo: {
		minHeight: 148,
		padding: 18,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		borderRadius: 22,
		backgroundColor: '#F7444F',
		overflow: 'hidden',
	},
	promoCopy: {
		flex: 1,
	},
	promoEyebrow: {
		color: '#FFE4D7',
		fontSize: 10,
		fontWeight: '700',
		letterSpacing: 1.1,
	},
	promoTitle: {
		marginTop: 7,
		color: '#FFFFFF',
		fontSize: 21,
		lineHeight: 25,
		fontWeight: '800',
	},
	promoDetail: {
		marginTop: 7,
		color: '#FFE4D7',
		fontSize: 12,
	},
	promoBadge: {
		width: 76,
		height: 76,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 38,
		backgroundColor: '#FFB342',
		transform: [{ rotate: '8deg' }],
	},
	promoBadgeTop: {
		color: '#7A3A23',
		fontSize: 19,
		fontWeight: '900',
	},
	promoBadgeBottom: {
		color: '#7A3A23',
		fontSize: 11,
		fontWeight: '800',
		letterSpacing: 1.5,
	},
	sectionHeading: {
		marginTop: 26,
		marginBottom: 14,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	sectionTitle: {
		color: '#30231F',
		fontSize: 19,
		fontWeight: '800',
	},
	resultCount: {
		color: '#9B8B80',
		fontSize: 12,
	},
	dishList: {
		gap: 12,
	},
	dishCard: {
		minHeight: 108,
		padding: 10,
		flexDirection: 'row',
		alignItems: 'center',
		borderRadius: 18,
		backgroundColor: '#FFFFFF',
	},
	dishArtwork: {
		width: 88,
		height: 88,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 14,
	},
	plate: {
		width: 62,
		height: 62,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 2,
		borderRadius: 31,
		backgroundColor: '#FFF9F2',
	},
	bunTop: {
		width: 40,
		height: 14,
		alignItems: 'center',
		justifyContent: 'center',
		flexDirection: 'row',
		gap: 7,
		borderTopLeftRadius: 22,
		borderTopRightRadius: 22,
		borderBottomLeftRadius: 4,
		borderBottomRightRadius: 4,
		backgroundColor: '#E99A3A',
	},
	seed: {
		width: 4,
		height: 3,
		borderRadius: 2,
		backgroundColor: '#FFF0C5',
	},
	secondSeed: {
		marginTop: -4,
	},
	lettuce: {
		width: 42,
		height: 5,
		borderRadius: 3,
		backgroundColor: '#75A747',
	},
	patty: {
		width: 38,
		height: 8,
		borderRadius: 3,
		backgroundColor: '#75412D',
	},
	bunBottom: {
		width: 38,
		height: 7,
		borderBottomLeftRadius: 7,
		borderBottomRightRadius: 7,
		backgroundColor: '#E99A3A',
	},
	dishInfo: {
		flex: 1,
		marginLeft: 12,
	},
	dishName: {
		color: '#30231F',
		fontSize: 14,
		fontWeight: '800',
	},
	dishDetail: {
		marginTop: 4,
		color: '#9B8B80',
		fontSize: 11,
	},
	dishMeta: {
		marginTop: 8,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	dishPrice: {
		color: '#F7444F',
		fontSize: 14,
		fontWeight: '800',
	},
	dishRating: {
		color: '#7A675D',
		fontSize: 11,
		fontWeight: '700',
	},
	addButton: {
		width: 28,
		height: 28,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 14,
		backgroundColor: '#FFF0ED',
	},
	addButtonText: {
		color: '#F7444F',
		fontSize: 19,
		fontWeight: '600',
	},
	emptyState: {
		paddingVertical: 22,
		color: '#75645A',
		fontSize: 14,
		textAlign: 'center',
	},
});
