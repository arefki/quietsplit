import * as sdk from "@anomaorg/anoma-app-sdk";
const names=Object.keys(sdk).filter(k=>/keyring|payaddress|valid/i.test(k));
console.log(names);
if(sdk.initSdk) await sdk.initSdk();
const kr=sdk.createUserKeyring();
const addr=sdk.getPayAddressFromKeyring?sdk.getPayAddressFromKeyring(kr):sdk.encodePayAddress(sdk.extractUserPublicKeys(kr));
console.log("payAddress",addr);
console.log("valid",sdk.isValidPayAddress(addr),"invalid",sdk.isValidPayAddress("not-an-address"));
