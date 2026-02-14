
import { View, Text,  ScrollView, } from 'react-native';
// import HelpCenterTabs from '../../components/HelpCenterTabs/HelpCenterTabs';
import Header from '../../components/Header/Header';
import Backbtn from '../../components/Backbtn';
import { container,Headtitle,COLORS } from '../../styles/globals';
import HelpCenterTabs from '../../components/HelpCenterTabs/HelpCenterTabs';
const HelpCenter = () => {
    return (
        <>
        <Header/>
        <View style={[container,{paddingTop:10}]}>
            <Backbtn/>

            <Text style={[Headtitle,{textAlign:'center'}]}>Frequently Asked Questions</Text>
          
           
            <ScrollView contentContainerStyle={{ width: '100%' }} showsVerticalScrollIndicator={false}>
               
                 <Text style={{textAlign:"center",marginTop:20, color:COLORS.secondary,fontSize:22}}>Coming Soon</Text>
               
               <HelpCenterTabs/>
            </ScrollView>

           
        </View></>
    );
};



export default HelpCenter;
