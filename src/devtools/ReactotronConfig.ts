import Reactotron from "reactotron-react-native";
import { reactotronRedux } from "reactotron-redux";

const reactotron = Reactotron.configure({ name: "Indika", port: 10000 })
  .useReactNative()
  .use(reactotronRedux())
  .connect();

export default reactotron;
