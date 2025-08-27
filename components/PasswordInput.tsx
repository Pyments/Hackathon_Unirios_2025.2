import { View, TextInput, TouchableOpacity } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from "react";

type PasswordInputProps = {
    password: string,
    setPassword: React.Dispatch<React.SetStateAction<string>>,
    inputStyles: any
}

const PasswordInput = ({password, setPassword, inputStyles} : PasswordInputProps) => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    return(
        <View style={{position: "relative"}}>
          <TextInput
            inputMode="text"
            placeholder="Digite sua Senha"
            style={inputStyles}
            value={password}
            onChangeText={value => setPassword(value)}
            secureTextEntry={showPassword}
            cursorColor={"#f0b40fff"}
            selectionColor={"#f0b40fff"}
          />
          <TouchableOpacity 
            style={{position: "absolute", right: 10, top: 5}}
            onPress={() => setShowPassword(!showPassword)}
            >
            <FontAwesome name="eye" size={24} color={"gray"} />
          </TouchableOpacity>
        </View>
    );
}

export default PasswordInput;