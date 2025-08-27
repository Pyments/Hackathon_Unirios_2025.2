import { View, TextInput, TouchableOpacity } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from "react";

type PasswordInputProps = {
    password: string,
    setPassword: React.Dispatch<React.SetStateAction<string>> | ((value: string) => void),
    inputStyles: any,
    placeholder?: string,
    editable?: boolean
}

const PasswordInput = ({password, setPassword, inputStyles, placeholder = "Digite sua Senha", editable = true} : PasswordInputProps) => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    return(
        <View style={{position: "relative"}}>
          <TextInput
            inputMode="text"
            placeholder={placeholder}
            style={inputStyles}
            value={password}
            onChangeText={value => setPassword(value)}
            secureTextEntry={!showPassword}
            cursorColor={"#f0b40fff"}
            selectionColor={"#f0b40fff"}
            editable={editable}
          />
          <TouchableOpacity 
            style={{position: "absolute", right: 10, top: 5}}
            onPress={() => setShowPassword(!showPassword)}
            >
            <FontAwesome name={showPassword ? "eye" : "eye-slash"} size={24} color={"gray"} />
          </TouchableOpacity>
        </View>
    );
}

export default PasswordInput;
