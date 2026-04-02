import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
    streakNumber: Number;
     
}

export default function UebersichtStreak({ streakNumber }: Props){

    return(
        <View>
            <Pressable>
                <View>
                    <Text>Dein Streak</Text>
                    <Text>{Number(streakNumber) || Number(0)}</Text>
                    <Ionicons name="flame" size={24} color="orange"/>
                </View>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({

})