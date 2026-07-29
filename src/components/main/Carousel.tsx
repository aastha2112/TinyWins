import { useRef, useState } from "react";
import { LayoutChangeEvent, ScrollView, StyleSheet, View } from "react-native";

interface CarouselProps {
  cards: React.ReactNode[]
}

const Carousel = ({ cards }: CarouselProps) => {
  const [active, setActive] = useState(0)
  const [width, setWidth] = useState(0)
  const ref = useRef<ScrollView>(null)

  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width)
  }

  return (
    <View style={styles.wrapper} onLayout={onLayout}>
      <ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width)
          setActive(idx)
        }}
      >
        {cards.map((card, i) => (
          <View key={i} style={{ width }}>
            {card}
          </View>
        ))}
      </ScrollView>

      {width > 0 && (
        <View style={styles.dots}>
          {cards.map((_, i) => (
            <View key={i} style={[styles.dot, i === active && styles.dotActive]} />
          ))}
        </View>
      )}
    </View>
  )
}

export default Carousel

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 16,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#D9D9D9",
  },
  dotActive: {
    backgroundColor: "#000",
    width: 20,
  },
})
