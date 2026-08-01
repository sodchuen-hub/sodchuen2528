"use client";

import * as React from "react";
import { AlertCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = { error: null };

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = React.useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <div>
        <Label htmlFor="admin-password">รหัสผ่านผู้ดูแลระบบ</Label>
        <Input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          placeholder="••••••••"
        />
      </div>

      {state.error && (
        <p className="flex items-start gap-2 rounded-xl bg-error-bg px-4 py-3 text-sm text-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" loading={pending}>
        <Lock className="h-4 w-4" />
        {pending ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ"}
      </Button>
    </form>
  );
}
