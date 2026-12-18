import { redirect } from "next/navigation";

// ponytail: 첫 화면이 정해지기 전까지 컴포넌트 목록으로 보냅니다.
export default function Home() {
  redirect("/ui");
}
