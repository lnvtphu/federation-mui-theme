import React, { useEffect, useState } from "react";
import { importRemote } from "@module-federation/utilities";

const RemoteWrapper = () => {
  const [RemoteButton, setRemoteButton] = useState(null);

  useEffect(() => {
    importRemote({
      url: "http://localhost:3001",
      scope: "remoteApp",
      module: "./RemoteButton",
    }).then((module) => setRemoteButton(() => module.default));
  }, []);

  if (!RemoteButton) return <div>Loading Remote Button...</div>;
  return <RemoteButton />;
};

export default RemoteWrapper;
