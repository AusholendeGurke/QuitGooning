import UebersichtStreak from '@/components/uebersicht_streak';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

let nameUser : string ='Fabrice';
let streak : number = 1;

export default function Index(){
    

    return (
        <View style={styles.body}>
            <ScrollView>
                <View style={styles.header}>
                    <View style={headerStyling.CenterView}>
                        <Text style={[headerStyling.CenterViewText,{color: 'white'}]}>GoonStopper</Text>
                    </View>
                    <View style={greetingsStyling.mainView}>
                        <Text style={greetingsStyling.mainViewText}>Willkommen, {nameUser}</Text>
                        <UebersichtStreak streakNumber={3}></UebersichtStreak>
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    body: {
        flex: 1,
    },
    header: {
        top: '0%',
        left: '0%',

        width: '100%',
        height: 75,

        marginTop: 20,

        backgroundColor: 'black',
    }
});

const headerStyling = StyleSheet.create({
    CenterView: {
        justifyContent: 'center',
        alignItems: 'center',

        height: '100%',
    },
    CenterViewText: {
        fontSize: 24,
        fontWeight: '900',
        color: 'white',
    }
})

const greetingsStyling = StyleSheet.create({
    mainView: {
        backgroundColor: 'red',

        marginTop: 1,

        
    }, mainViewText: {
        fontSize: 20,
    }
})