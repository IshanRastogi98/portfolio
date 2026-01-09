import { adminAuth, adminDb } from "@/lib/firebase-admin/firebase-admin";

export default async function TestAdmin() {
  // const snap = await adminDb.collection("roles").get();
  // const ids = snap.docs.map((d) => d.id);
  // const user = await adminAuth.getUser(ids[0]);
  // await adminAuth
  //   .setCustomUserClaims("p5ZLbJgLEChoE35k2f6JNaNMWyB3", {
  //     role: "master",
  //     isAdmin:  true,
  //     isMaster: true,
  //   })
  //    console.log("set");
  // const applicationsSnap = await adminDb.collection("admin_applications").get();
  return (
    <pre>
      {/* {JSON.stringify(
        snap.docs.map((d) => d.id),
        null,
        2
      )}
      <br />
      <br />
      {JSON.stringify(
        applicationsSnap.docs.map((d) => d),
        null,
        2
      )} */}
      Hello Tester
    </pre>
  );
}
