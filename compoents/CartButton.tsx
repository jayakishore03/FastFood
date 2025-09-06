import { images } from "@/constants";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CartButton = (): JSX.Element => {
  const totalItems = 10;

  return (
    <TouchableOpacity
      style={{
        position: "relative",
        marginRight: 15,
      }}
      onPress={() => {}}
    >
      {/* Black Circle with Bag */}
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: "black",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={images.bag}
          style={{ width: 20, height: 20, tintColor: "white" }}
          resizeMode="contain"
        />
      </View>

      {/* Orange Badge */}
      {totalItems > 0 && (
        <View
          style={{
            position: "absolute",
            right: -2,
            top: -9,
            backgroundColor: "orange",
            borderRadius: 10,
            width: 20,
            height: 20,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "white", fontSize: 12, fontWeight: "bold" }}>
            {totalItems}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CartButton;