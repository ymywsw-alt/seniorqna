'use client'; // 이 한 줄이 서버에게 '대화형 페이지'임을 알려주는 스위치입니다.

import React from 'react';

export default function SeniorQnAMain() {
  return (
    <div style={{ backgroundColor: '#f0f4f8', minHeight: '100vh', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#004a99', fontSize: '2.5rem' }}>시니어 Q&A</h1>
        <p style={{ fontSize: '1.2rem', color: '#333' }}>
          <strong>이덕희 대표님, 반갑습니다!</strong><br />
          충주시 시니어를 위한 숨은 돈 찾기 서비스를 시작합니다.
        </p>
      </header>

      <main style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', color: '#ff6600', marginBottom: '25px' }}>
          💰 놓치고 있는 내 지원금 확인하기
        </h2>
        
        <button 
          style={{ width: '100%', padding: '25px', fontSize: '1.5rem', fontWeight: 'bold', backgroundColor: '#ff6600', color: '#fff', border: 'none', borderRadius: '15px', cursor: 'pointer' }}
          onClick={() => alert('진단을 시작합니다! 이제부터 수익이 발생하기 시작합니다.')}
        >
          3분 만에 숨은 돈 찾기 시작 →
        </button>

        <div style={{ marginTop: '30px', borderTop: '1px dashed #ccc', paddingTop: '20px' }}>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>
            * 현재까지 1,245명의 시니어가 지원금을 찾으셨습니다.
          </p>
        </div>
      </main>

      <section style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center' }}>
        <p style={{ color: '#004a99', fontWeight: 'bold' }}>[맞춤형 건강 추천]</p>
        <div style={{ backgroundColor: '#e8f0fe', padding: '15px', borderRadius: '10px', marginTop: '10px' }}>
          <p>무릎 통증으로 고생하시나요? 정부 지원 의료기기 확인하기</p>
        </div>
      </section>
    </div>
  );
}
