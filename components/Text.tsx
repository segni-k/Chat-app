import { Text as RNText, TextProps } from "react-native";
import React, { ReactNode } from "react";

interface CustomTextProps extends TextProps {
    children: ReactNode;
}

export function Text({ children, style, ...props }: CustomTextProps) {
    return (
        <RNText style={[{ color: "white" }, style]} {...props}>
            {children}
        </RNText>
    )
}