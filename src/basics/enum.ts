// Note: enum default values can be either a number or string datatype.

enum Roles {
  ADMIN = 1,
  READ = 2,
  WRITE = 3,
  READ_ONLY = 4,
  WRITE_ONLY = 5,
  READ_WRITE = 6,
}

enum StatusCode {
  success = 200,
  error = 404,
  redirect = 301,
}

let developer = {
  firstname: "rick",
  lastname: "stalker",
  roles: Roles.WRITE_ONLY,
  status: StatusCode.redirect,
};

console.log(
  Roles.ADMIN === developer.roles
    ? "Developer has admin rights"
    : "You're an unauthorized user",
);

console.log(
  StatusCode.redirect === developer.status
    ? "Redirect the URL to the legacy supported website!"
    : StatusCode.error === developer.status
      ? "Page Not Found."
      : "Data fetched successfully.",
);
