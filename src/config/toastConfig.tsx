import Icon from "@/components/Icon";
import { fonts, palette } from "@/shared/theme/tokens";
import { TextStyle, View, ViewStyle } from "react-native";
import {
  BaseToast,
  BaseToastProps,
  ErrorToast,
} from "react-native-toast-message";

const MARGIN_TOP = 32;
const PADDING = 4;

/**
 * Estilo comum dos toasts. A lib usa largura fixa de 340 por padrão;
 * aqui ocupa 95% da tela (o container do toast já é a largura inteira).
 */
const baseStyle: ViewStyle = {
  width: "95%",
  borderRadius: 12,
  marginTop: MARGIN_TOP,
};

/**
 * Tamanho dos textos do toast.
 * Só com text1: mantém o tamanho maior.
 * Com text2: diminui o text1 e o text2 acompanha, um tamanho abaixo.
 */
const getTextStyles = (
  text2?: string,
): { text1Style: TextStyle; text2Style: TextStyle } => {
  const hasText2 = !!text2?.length;

  return {
    text1Style: {
      fontFamily: fonts.UnageoMedium,
      fontSize: hasText2 ? fonts.sizeSmall : fonts.sizeMedium,
      color: palette.white,
    },
    text2Style: {
      fontFamily: fonts.UnageoRegular,
      fontSize: fonts.sizeSmall,
      color: palette.white,
    },
  };
};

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
        ...baseStyle,
        borderLeftColor: palette.success,
        backgroundColor: palette.success,
      }}
      contentContainerStyle={{ padding: PADDING, gap: 8 }}
      {...getTextStyles(props.text2)}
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
        ...baseStyle,
        borderLeftColor: palette.error,
        backgroundColor: palette.error,
      }}
      contentContainerStyle={{ padding: PADDING, gap: 8 }}
      {...getTextStyles(props.text2)}
    />
  ),
};

export default toastConfig;
