import Icon from "@/components/Icon";
import { fonts, palette } from "@/shared/theme/tokens";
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
        borderLeftColor: palette.success,
        backgroundColor: palette.success,
        borderRadius: 12,
        marginTop: MARGIN_TOP,
      }}
      contentContainerStyle={{ padding: 16, gap: 8 }}
      text1Style={{
        fontFamily: fonts.UnageoMedium,
        fontSize: fonts.sizeMedium,
        color: palette.white,
      }}
      text2Style={{
        fontFamily: fonts.UnageoRegular,
        fontSize: fonts.sizeSmall,
        color: palette.white,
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
        borderLeftColor: palette.error,
        backgroundColor: palette.error,
        borderRadius: 12,
        marginTop: MARGIN_TOP,
      }}
      contentContainerStyle={{ padding: 16, gap: 8 }}
      text1Style={{
        fontFamily: fonts.UnageoMedium,
        fontSize: fonts.sizeMedium,
        color: palette.white,
      }}
      text2Style={{
        fontFamily: fonts.UnageoRegular,
        fontSize: fonts.sizeSmall,
        color: palette.white,
      }}
    />
  ),
};

export default toastConfig;
