'use client'
// localhost:****/scanner からアクセス
// zxing  のインストールが必要
import { BrowserMultiFormatReader } from "@zxing/browser";
import { Result } from "@zxing/library";
import React, { useRef, useEffect, useState } from "react";

const IsbnScannerPage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isbn, setIsbn] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  const startScan = async () => {

    if (scanning) return;

    setScanning(true);
    const codeReader = new BrowserMultiFormatReader();
    codeReaderRef.current = codeReader;

    console.log('scan start');

    // 継続的にコールバックを呼ぶ
    codeReader.decodeFromVideoDevice(
      undefined,
      videoRef.current!,
      (result: Result | undefined, err) => {
        if (result) {
          const text = result.getText();
          console.log('sucess:', text);
          setIsbn(text);
          stopScan(); // 成功したら停止
        }
        if (err) {
          // デコードエラー（バーコードがまだ検出されない等）は無視でOK
          console.warn(err);
        }
      }
    );

  };

  const stopScan = () => {
    setScanning(false);
    console.log('scan stop');
  };

  useEffect(() => {
    return () => {
    };
  }, []);

  return (
    <div style={{ padding: 120 }}>
      <h1><strong>ISBNバーコードスキャナ（試作）</strong></h1>

      <p>・なにをしたい？</p>
      <p> ISBNバーコードをスキャンして ISBNコードを取得したい</p>
      <p> スキャン開始ボタンで、スキャン開始</p>
      <p> スキャン停止ボタンで、スキャン中止</p>
      <p> スキャン結果を得たらただちに停止し、スキャン結果[isbn] もしくはエラー出力を得たい</p>
      <p>・現状の問題点</p>
      <p> バーコードのスキャンを開始したまま処理が返ってこない</p>
      <p> L25 codeReader.decodeFromVideoDevice が result なりerrなりを返してこない </p>

      <video ref={videoRef} style={{ width: 600, height: 150 }} />
      <div style={{ marginTop: 16, rowGap: 20}}>
        <button
          onClick={startScan}
          disabled={scanning}
          style={{
            borderRadius: 8,
            backgroundColor: scanning ? '#cccccc': 'blue',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          スキャン開始
        </button>
        <button
          onClick={stopScan}
          disabled={!scanning}
          style={{
            borderRadius: 8,
            backgroundColor: !scanning ? '#cccccc' : 'blue',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          スキャン停止
        </button>
      </div>
      <div style={{ marginTop: 24 }}>
        {isbn ? <span>ISBN: {isbn}</span> : <span>バーコードを読み取ってください</span>}
      </div>
    </div>
  );
};

export default IsbnScannerPage;
