import Icon from "@/components/Icon";
import { Store } from "@/shared/interfaces/store";
import React from "react";
import PlaceCard from "../PlaceCard";
import {
  Container,
  Header,
  HeaderIcon,
  List,
  SeeAllButton,
  SeeAllLabel,
  Title,
  TitleRow,
} from "./styles";

interface MadeForYouProps {
  data: Store[];
  onPressSeeAll?: () => void;
  onPressStore?: (store: Store) => void;
}

const MadeForYou = ({ data, onPressSeeAll, onPressStore }: MadeForYouProps) => {
  return (
    <Container>
      <Header>
        <TitleRow>
          <HeaderIcon
            source={require("../../../../../../assets/images/home/made-for-you-icon.png")}
            contentFit="contain"
          />
          <Title>Feitos para você</Title>
        </TitleRow>
        <SeeAllButton
          onPress={onPressSeeAll}
          hitSlop={8}
          accessibilityRole="button"
        >
          <SeeAllLabel>Ver tudo</SeeAllLabel>
          <Icon name="chevronRight" color="textPrimary" size={8} />
        </SeeAllButton>
      </Header>
      <List
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => (item as Store).id}
        renderItem={({ item }) => (
          <PlaceCard store={item as Store} onPress={onPressStore} />
        )}
        contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
      />
    </Container>
  );
};

export default MadeForYou;
