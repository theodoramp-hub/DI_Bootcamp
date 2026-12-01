"use strict";
// //Exercise 1: Class with Access Modifiers
function printUserDetails(user) {
    console.log(`${user.id} ${user.name} ${user.email} ${user.membershipLevel}`);
}
const premiumUser = {
    id: 1,
    name: "Marios",
    email: "marios@panaska.com",
    membershipLevel: "Pro"
};
printUserDetails(premiumUser);
