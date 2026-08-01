import { StyleSheet, Text, View, TextInput } from "react-native";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface AppTextInputControllerProps< T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  rules?: object;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

const AppTextInputController = <T extends FieldValues> ({
  control,
  name,
  rules,
  placeholder,
  secureTextEntry,
  keyboardType,
}: AppTextInputControllerProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <>
            <TextInput
                value={value}
                onChangeText={onChange}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                style={{...styles.inputStyle, borderColor: error ? "red" : "lightblue"}}
            />
            {error && <Text style={styles.errorTextStyle}>{error?.message || "Error"}</Text>}
        </>
      )}
    />
  );
};

export default AppTextInputController;

const styles = StyleSheet.create({
    inputStyle: {
        width: '80%',
        borderColor: "red",
        borderWidth: 1,
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    errorTextStyle: {
      color: "red",
      marginBottom: 10,
    }
});
