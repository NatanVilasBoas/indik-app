import { Redirect } from "expo-router";

const AuthenticatedIndex = () => {
  return <Redirect href="/authenticated/home" />;
};

export default AuthenticatedIndex;
