export class Student {
  _name;
  _course;
  _hasScholarship;

  constructor(name = "Иван", course = 1, hasScholarship = false) {
    this._name = name;
    this._course = course;
    this._hasScholarship = hasScholarship;
  }

  get name() {
    return this._name;
  }
  set name(value) {
    if (typeof value === "string" && value.trim() !== "") {
      this._name = value;
    } else {
      console.error("Имя должно быть непустой строкой");
    }
  }

  get course() {
    return this._course;
  }
  set course(value) {
    if (typeof value === "number" && value >= 1 && value <= 6) {
      this._course = value;
    } else {
      console.error("Курс должен быть числом от 1 до 6");
    }
  }

  get hasScholarship() {
    return this._hasScholarship;
  }
  set hasScholarship(value) {
    if (typeof value === "boolean") {
      this._hasScholarship = value;
    } else {
      console.error("hasScholarship должен быть boolean");
    }
  }

  show() {
    console.log("=== Информация о студенте ===");
    console.log(`Имя: ${this._name}`);
    console.log(`Курс: ${this._course}`);
    console.log(`Стипендия: ${this._hasScholarship}`);
  }

  delete() {
    Object.keys(this).forEach((key) => {
      delete this[key];
    });
    Object.freeze(this);
    console.log("Экземпляр студента удален.");
  }

  copy() {
    return this;
  }

  #giveScholarship() {
    this._hasScholarship = true;
  }

  approveScholarship() {
    this.#giveScholarship();
  }

  static clone(studentInstance) {
    return new Student(
      studentInstance.name,
      studentInstance.course,
      studentInstance.hasScholarship
    );
  }
}
