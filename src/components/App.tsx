import { useState } from 'react'
import { Scanner } from './Scanner'
export const App = () => {
  const [codes, setCodes] = useState<string[]>([])
  return (
    <div>
      <Scanner
        onReadCode={(result) => setCodes((codes) => Array.from(new Set([...codes, result.getText()])))}
      />
      <textarea value={codes.join('\n')} />
      <button type={'button'}>コピー</button>
    </div>
  )
}
