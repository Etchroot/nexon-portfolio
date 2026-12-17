import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="container" style={{ padding: '120px 16px', textAlign: 'center' }}>
      <h1>없는 페이지입니다</h1>
      <p>주소를 다시 확인해 주세요.</p>
      <Link to="/">첫 화면으로 가기</Link>
    </main>
  )
}
