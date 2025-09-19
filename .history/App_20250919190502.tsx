import React, { useRef, useState, useCallback, useMemo } from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { height: screenHeight } = Dimensions.get('window');

const CATEGORIES = [
    { id: 1, title: 'Appetizers', color: '#FF6B6B' },
    { id: 2, title: 'Main Courses', color: '#4ECDC4' },
    { id: 3, title: 'Desserts', color: '#45B7D1' },
    { id: 4, title: 'Beverages', color: '#96CEB4' },
    { id: 5, title: 'Specials', color: '#FECA57' }
];

const ITEMS_PER_CATEGORY = 8;

export default function ScrollViewAnchorExample() {
    const scrollViewRef = useRef<ScrollView>(null);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number>(1);
    const [categoryPositions, setCategoryPositions] = useState<Map<number, number>>(new Map());
    const [showTitleInHeader, setShowTitleInHeader] = useState(false);
    const [headerPosition, setHeaderPosition] = useState(0);

    // Скролл к якорю категории
    const scrollToCategory = useCallback((categoryId: number) => {
        const categoryPosition = categoryPositions.get(categoryId);

        if (categoryPosition !== undefined && scrollViewRef.current) {
            const offsetY = Math.max(0, categoryPosition - 100); // 100px буфер для sticky header

            scrollViewRef.current.scrollTo({
                y: offsetY,
                animated: true
            });

            // Обновляем выбранную категорию
            setTimeout(() => {
                setSelectedCategoryId(categoryId);
            }, 50);
        }
    }, [categoryPositions]);

    // Обработчик layout категории для сохранения позиции якоря
    const handleCategorySelect = useCallback((categoryId: number) => {
        console.log('🎯 Category selected:', categoryId);

        // Добавьте проверку на множественные вызовы
        if (isScrolling) {
            console.log('⚠️ Scroll in progress, ignoring category select');
            return;
        }

        setIsScrolling(true);
        scrollToTarget(categoryId);

        // Сбрасываем флаг через небольшую задержку
        setTimeout(() => {
            setIsScrolling(false);
        }, 300);
    }, [scrollToTarget, isScrolling]);
    // Обработчик скролла
    const handleScroll = useCallback((event: any) => {
        const scrollY = event.nativeEvent.contentOffset.y;

        // Показываем заголовок в header при скролле
        setShowTitleInHeader(scrollY > headerPosition + 50);

        // Автоматическое определение активной категории по позиции скролла
        let activeCategory = 1;
        categoryPositions.forEach((position, categoryId) => {
            if (scrollY >= position - 150) { // 150px буфер
                activeCategory = categoryId;
            }
        });

        if (activeCategory !== selectedCategoryId) {
            setSelectedCategoryId(activeCategory);
        }
    }, [headerPosition, categoryPositions, selectedCategoryId]);

    const handleHeaderLayout = useCallback((event: any) => {
        const { y } = event.nativeEvent.layout;
        setHeaderPosition(y);
    }, []);

    // Мемоизированные элементы категорий для производительности
    const categoryItems = useMemo(() => CATEGORIES, []);

    return (
        <View style={styles.container}>
            {/* Основной заголовок */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    {showTitleInHeader ? 'Menu Categories' : 'Restaurant Menu'}
                </Text>
            </View>

            <ScrollView
                ref={scrollViewRef}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                stickyHeaderIndices={[1]} // Делаем категории sticky
                showsVerticalScrollIndicator={true}
            >
                {/* Заголовочная секция */}
                <View onLayout={handleHeaderLayout} style={styles.heroSection}>
                    <Text style={styles.heroTitle}>Welcome to Our Restaurant</Text>
                    <Text style={styles.heroSubtitle}>Delicious food awaits you</Text>
                </View>

                {/* Sticky Header с категориями */}
                <View style={styles.stickyHeader}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesContainer}
                    >
                        {categoryItems.map((category) => (
                            <TouchableOpacity
                                key={category.id}
                                style={[
                                    styles.categoryChip,
                                    selectedCategoryId === category.id && styles.categoryChipActive
                                ]}
                                onPress={() => scrollToCategory(category.id)}
                            >
                                <Text style={[
                                    styles.categoryText,
                                    selectedCategoryId === category.id && styles.categoryTextActive
                                ]}>
                                    {category.title}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Контент с категориями */}
                <View style={styles.contentContainer}>
                    {categoryItems.map((category) => (
                        <View
                            key={category.id}
                            onLayout={handleCategoryLayout(category.id)}
                            style={styles.categorySection}
                        >
                            <Text style={[styles.categoryTitle, { color: category.color }]}>
                                {category.title}
                            </Text>

                            {/* Элементы в категории */}
                            {Array.from({ length: ITEMS_PER_CATEGORY }, (_, index) => (
                                <View key={index} style={[styles.menuItem, { borderLeftColor: category.color }]}>
                                    <Text style={styles.itemTitle}>
                                        {category.title} Item {index + 1}
                                    </Text>
                                    <Text style={styles.itemDescription}>
                                        Description of the delicious {category.title.toLowerCase()} item
                                    </Text>
                                    <Text style={styles.itemPrice}>
                                        ${(Math.random() * 20 + 5).toFixed(2)}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    ))}

                    {/* Дополнительное пространство внизу */}
                    <View style={styles.bottomSpacing} />
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        backgroundColor: '#000',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    headerTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    heroSection: {
        backgroundColor: '#1a1a1a',
        padding: 32,
        alignItems: 'center',
        minHeight: 200,
        justifyContent: 'center',
    },
    heroTitle: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    heroSubtitle: {
        color: '#ccc',
        fontSize: 16,
        textAlign: 'center',
    },
    stickyHeader: {
        backgroundColor: '#000',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    categoriesContainer: {
        paddingHorizontal: 16,
    },
    categoryChip: {
        backgroundColor: '#333',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 12,
    },
    categoryChipActive: {
        backgroundColor: '#007AFF',
    },
    categoryText: {
        color: '#ccc',
        fontWeight: '500',
        fontSize: 14,
    },
    categoryTextActive: {
        color: 'white',
        fontWeight: 'bold',
    },
    contentContainer: {
        backgroundColor: '#000',
        minHeight: screenHeight,
    },
    categorySection: {
        paddingHorizontal: 16,
        paddingTop: 24,
    },
    categoryTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        paddingBottom: 8,
        borderBottomWidth: 2,
        borderBottomColor: 'currentColor',
    },
    menuItem: {
        backgroundColor: '#1a1a1a',
        padding: 16,
        marginBottom: 12,
        borderRadius: 8,
        borderLeftWidth: 4,
    },
    itemTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    itemDescription: {
        color: '#ccc',
        fontSize: 14,
        marginBottom: 8,
        lineHeight: 20,
    },
    itemPrice: {
        color: '#4CAF50',
        fontSize: 16,
        fontWeight: 'bold',
    },
    bottomSpacing: {
        height: 100,
    },
});