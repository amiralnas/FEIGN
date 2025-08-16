import { Toast } from "react-native-toast-message/lib/src/Toast";

export const toastShow = ( tittle, message, type, icon ) => {
  Toast.show({
    type: "costumeToast",
    text1: tittle,
    text2: message,
    props: {
      icon: icon,
      jenis: type,
    },
  });
};
