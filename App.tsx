import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { StyleSheet, Text, View, Button } from "react-native";
import AppTextInputController from "./src/components/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver} from "@hookform/resolvers/yup";

const schema = yup.object({
  username: yup
    .string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters"),
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
}).required();

type FormData = yup.InferType<typeof schema>;

export default function App() {
  const { control, handleSubmit, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const saveData = (data: FormData) => {
    console.log(data);
    reset();
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <AppTextInputController
          control={control}
          name={"username"}
          placeholder="Enter Name"
        />
        <AppTextInputController
          control={control}
          name={"email"}
          placeholder="Enter Email"
        />
        <AppTextInputController
          control={control}
          name={"password"}
          placeholder="Enter Password"
          secureTextEntry={true}
        />
        <Button
          title="Submit"
          onPress={handleSubmit((formData) => saveData(formData))}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
