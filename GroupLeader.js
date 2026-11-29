import { Student } from "./Student.js";

export class GroupLeader extends Student {
  _isActive;

  constructor(name = "Анна", course = 2, hasScholarship = true, isActive = true) {
    super(name, course, hasScholarship);
    this._isActive = isActive;
  }

  get isActive() {
    return this._isActive;
  }
  set isActive(value) {
    if (typeof value === "boolean") {
      this._isActive = value;
    } else {
      console.error("isActive должен быть boolean");
    }
  }

  show() {
    console.log("=== Информация о старосте ===");
    console.log(`Имя: ${this._name}`);
    console.log(`Курс: ${this._course}`);
    console.log(`Стипендия: ${this._hasScholarship}`);
    console.log(`Активен: ${this._isActive}`);
  }

  delete() {
    super.delete();
    console.log("Полномочия старосты сняты.");
  }

  copy() {
    return this;
  }

  static clone(leaderInstance) {
    return new GroupLeader(
      leaderInstance.name,
      leaderInstance.course,
      leaderInstance.hasScholarship,
      leaderInstance.isActive
    );
  }
}
