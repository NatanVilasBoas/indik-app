import Icon from "@/components/Icon";
import theme from "@/shared/theme/theme";
import { View } from "react-native";
import {
  BaseToast,
  BaseToastProps,
  ErrorToast,
} from "react-native-toast-message";

const MARGIN_TOP = 32;

const toastConfig = {
  success: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      renderLeadingIcon={() => (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: 16,
          }}
        >
          <Icon name="check" size={16} color="white" />
        </View>
      )}
      style={{
        borderLeftColor: theme.colors.success,
        backgroundColor: theme.colors.success,
        borderRadius: 12,
        marginTop: MARGIN_TOP,
      }}
      contentContainerStyle={{ padding: 16, gap: 8 }}
      text1Style={{
        fontFamily: theme.fonts.DMSansMedium,
        fontSize: theme.fonts.sizeMedium,
        color: theme.colors.white,
      }}
      text2Style={{
        fontFamily: theme.fonts.DMSansRegular,
        fontSize: theme.fonts.sizeSmall,
        color: theme.colors.white,
      }}
    />
  ),
  error: (props: BaseToastProps) => (
    <ErrorToast
      {...props}
      renderLeadingIcon={() => (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: 16,
          }}
        >
          <Icon name="error" size={16} color="white" />
        </View>
      )}
      style={{
        borderLeftColor: theme.colors.error,
        backgroundColor: theme.colors.error,
        borderRadius: 12,
        marginTop: MARGIN_TOP,
      }}
      contentContainerStyle={{ padding: 16, gap: 8 }}
      text1Style={{
        fontFamily: theme.fonts.DMSansMedium,
        fontSize: theme.fonts.sizeMedium,
        color: theme.colors.white,
      }}
      text2Style={{
        fontFamily: theme.fonts.DMSansRegular,
        fontSize: theme.fonts.sizeSmall,
        color: theme.colors.white,
      }}
    />
  ),
};

export default toastConfig;
