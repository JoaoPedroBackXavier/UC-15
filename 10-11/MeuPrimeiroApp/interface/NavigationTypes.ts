import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, ParamListBase } from '@react-navigation/native';


export interface StackParamList extends ParamListBase {
  Home: undefined;
  EditProfile: undefined;
  Settings: undefined;
}

export interface HomeScreenProps {
    navigation: NativeStackNavigationProp<StackParamList, 'Home'>;
  }

export interface ProfileScreenProps {
    navigation: NativeStackNavigationProp<StackParamList, 'EditProfile'>;
  }

export interface SettingsScreenProps {
    navigation: NativeStackNavigationProp<StackParamList, 'Settings'>;
}