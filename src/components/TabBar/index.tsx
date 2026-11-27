import { useLinkBuilder } from "expo-router/react-navigation";
import type { BottomTabBarProps } from "expo-router/tabs";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "styled-components/native";
import { CustomTabBar, CustomTabBarItem, CustomTabBarLabel } from "./styles";

export function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const { buildHref } = useLinkBuilder();
  const theme = useTheme();

  return (
    <SafeAreaView
      edges={["bottom"]}
      style={{ backgroundColor: theme.colors.tabBarBackground }}
    >
      <CustomTabBar>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;

          const isFocused = state.index === index;
          const color = isFocused
            ? theme.colors.tabBarActive
            : theme.colors.tabBarInactive;

          const onPress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <CustomTabBarItem
              key={route.key}
              href={buildHref(route.name, route.params)}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
            >
              {options.tabBarIcon &&
                options.tabBarIcon({ focused: isFocused, color, size: 24 })}
              {typeof label === "function" ? (
                label({
                  focused: isFocused,
                  color,
                  position: options.tabBarLabelPosition ?? "below-icon",
                  children: route.name,
                })
              ) : (
                <CustomTabBarLabel
                  accessibilityState={isFocused ? { selected: true } : {}}
                >
                  {label}
                </CustomTabBarLabel>
              )}
            </CustomTabBarItem>
          );
        })}
      </CustomTabBar>
    </SafeAreaView>
  );
}
