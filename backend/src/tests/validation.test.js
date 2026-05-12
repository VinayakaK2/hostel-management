const { attendanceSchema } = require("../validations/schemas");

describe("attendance validation", () => {
  it("rejects invalid status", () => {
    const result = attendanceSchema.safeParse({
      body: {
        studentId: "s1",
        hostelId: "h1",
        date: new Date(),
        status: "P",
      },
      params: {},
      query: {},
    });
    expect(result.success).toBe(false);
  });
});
