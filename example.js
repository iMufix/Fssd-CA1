var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var User = /** @class */ (function () {
    function User(fName, lName, age) {
        this.fName = fName;
        this.lName = lName;
        this.age = age;
    }
    User.prototype.getAge = function () {
        return this.age;
    };
    User.prototype.getInfo = function () {
        return "Name : ".concat(this.fName);
    };
    return User;
}());
var Admin = /** @class */ (function (_super) {
    __extends(Admin, _super);
    function Admin(fName, lName, age, role) {
        var _this = _super.call(this, fName, lName, age) || this;
        _this.role = role;
        return _this;
    }
    Admin.prototype.getInfo = function () {
        return "Name : ".concat(this.fName, " Role : ").concat(this.role);
    };
    return Admin;
}(User));
var user1 = new User('Mufid', 'Mohd', 25);
var user2 = new Admin('Mufid', 'Mohd', 25, 'Administator');
console.log(user1.age);
console.log(user2.getInfo());
