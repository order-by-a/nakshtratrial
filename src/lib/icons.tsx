import { ShieldAlert, ShieldCheck, CircleDot } from "lucide-react";

export const statusIcons = {
  Normal: <CircleDot className="h-4 w-4 text-green-500" />,
  Threat: <ShieldAlert className="h-4 w-4 text-destructive" />,
  Blocked: <ShieldCheck className="h-4 w-4 text-orange-500" />,
};
