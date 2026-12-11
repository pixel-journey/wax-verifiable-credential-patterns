import { describe, expect, it } from "vitest";
import {
  courseOnlyIsConsistent,
  emptySha256Matches,
  hiddenWhenCourseOnly,
  sensitiveClaimKeys,
  signatureUnchecked,
} from "./credentialFlags";

describe("credential flags", () => {
  it("matches the empty SHA-256 vector and leaves the signature unchecked", () => {
    expect(emptySha256Matches()).toBe(true);
    expect(signatureUnchecked()).toBe(true);
    expect(sensitiveClaimKeys()).toEqual(["holder_name", "score"]);
    expect(hiddenWhenCourseOnly()).toEqual(["holder_name", "score"]);
    expect(courseOnlyIsConsistent()).toBe(true);
  });
});
