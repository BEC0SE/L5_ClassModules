import { GroupLeader } from "./GroupLeader.js";

const leaders = [
  new GroupLeader("Арсений", 2, true, true),
  new GroupLeader("Дарья", 3, false, true),
];

leaders.forEach((leader) => {
  leader.show();
});
