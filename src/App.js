import { BrowserRouter, Routes, Route } from 'react-router-dom';
import KakaoCallback from './pages/kakaoCallback';
import LoginSuccess from "./pages/LoginSuccess";

const CLIENT_ID = '';
const REDIRECT_URI = 'http://13.209.39.26:8080//login/oauth2/code/kakao';
// const REDIRECT_URI = 'http://localhost:8080//login/oauth2/code/kakao';

// const kakaoAuthUrl = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`;
const kakaoAuthUrl = `http://13.209.39.26:8080/oauth2/authorization/kakao`
// const kakaoAuthUrl = `http://localhost:8080/oauth2/authorization/kakao`

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <div>
                            <h1>테스트용 로그인</h1>
                            <a href={kakaoAuthUrl}>
                                <button>카카오 로그인</button>
                            </a>
                        </div>
                    }
                />
                <Route path="/login-success" element={<LoginSuccess />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;