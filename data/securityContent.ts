export const securityContent = {
  networkThreats: {
    title: "ネットワークに潜む脅威と情報セキュリティ",
    sections: [
      {
        heading: "情報セキュリティの3要素",
        content: `情報セキュリティとは、情報資産を様々な脅威から守ることです。基本となる3つの要素（CIA）を理解しましょう。`,
        points: [
          {
            term: "機密性（Confidentiality）",
            description: "許可された人だけが情報にアクセスできる状態を保つこと。パスワード、暗号化、アクセス制御などで実現。"
          },
          {
            term: "完全性（Integrity）", 
            description: "情報が正確で改ざんされていない状態を保つこと。デジタル署名、ハッシュ値、チェックサムなどで確認。"
          },
          {
            term: "可用性（Availability）",
            description: "必要な時に情報やシステムが利用できる状態を保つこと。冗長化、バックアップ、DDoS対策などで実現。"
          }
        ]
      },
      {
        heading: "主な脅威の種類",
        content: `ネットワークには様々な脅威が潜んでいます。代表的な攻撃手法を理解し、対策を学びましょう。`,
        points: [
          {
            term: "DoS攻撃・DDoS攻撃",
            description: "大量のデータを送りつけてサービスを停止させる攻撃。DDoSは複数のコンピュータから同時に攻撃する分散型。"
          },
          {
            term: "中間者攻撃（MITM）",
            description: "通信の間に入り込み、データを盗聴・改ざんする攻撃。公衆Wi-Fiなどで発生しやすい。"
          },
          {
            term: "SQLインジェクション",
            description: "Webアプリケーションの入力フォームに不正なSQL文を入力し、データベースを不正操作する攻撃。"
          },
          {
            term: "クロスサイトスクリプティング（XSS）",
            description: "Webページに悪意のあるスクリプトを埋め込み、ユーザーのブラウザで実行させる攻撃。"
          },
          {
            term: "フィッシング",
            description: "偽のメールやWebサイトでユーザーを騙し、個人情報やパスワードを盗む詐欺手法。"
          }
        ]
      },
      {
        heading: "ソーシャルエンジニアリング",
        content: `技術的な手段ではなく、人間の心理的な隙を突いて情報を盗む手法です。`,
        points: [
          {
            term: "標的型攻撃",
            description: "特定の組織や個人を狙い、カスタマイズされた攻撃を仕掛ける手法。APT（Advanced Persistent Threat）とも呼ばれる。"
          },
          {
            term: "ショルダーハッキング",
            description: "肩越しにパスワードや機密情報を盗み見る単純だが効果的な手法。"
          },
          {
            term: "トラッシング",
            description: "ゴミ箱から機密情報が書かれた書類を探し出す手法。適切な廃棄処理が重要。"
          }
        ]
      }
    ]
  },
  authentication: {
    title: "ユーザ認証とアクセス管理",
    sections: [
      {
        heading: "認証の3要素",
        content: `本人確認を行うための認証には、主に3つの要素があります。`,
        points: [
          {
            term: "知識認証（Something You Know）",
            description: "パスワード、PINコード、秘密の質問など、本人だけが知っている情報による認証。"
          },
          {
            term: "所持認証（Something You Have）",
            description: "ICカード、トークン、スマートフォンなど、本人だけが持っている物による認証。"
          },
          {
            term: "生体認証（Something You Are）",
            description: "指紋、顔、虹彩、声紋など、本人の身体的特徴による認証。"
          }
        ]
      },
      {
        heading: "多要素認証と多段階認証",
        content: `セキュリティを高めるため、複数の認証方法を組み合わせる手法です。`,
        points: [
          {
            term: "多要素認証（MFA）",
            description: "異なる種類の認証要素を2つ以上組み合わせる方法。例：パスワード＋指紋認証。"
          },
          {
            term: "多段階認証",
            description: "同じまたは異なる認証を複数回行う方法。例：パスワード入力後、SMSで送られるコードを入力。"
          }
        ]
      },
      {
        heading: "シングルサインオン（SSO）",
        content: `一度の認証で複数のシステムにアクセスできる仕組みです。`,
        points: [
          {
            term: "SAML",
            description: "Security Assertion Markup Language。異なるドメイン間で認証情報を交換するためのXMLベースの標準規格。"
          },
          {
            term: "OAuth",
            description: "第三者のアプリケーションに対して、限定的なアクセス権限を与えるための認可プロトコル。"
          },
          {
            term: "OpenID Connect",
            description: "OAuth 2.0をベースにした認証プロトコル。GoogleやFacebookログインなどで使用。"
          }
        ]
      },
      {
        heading: "アクセス制御",
        content: `認証後のユーザーに対して、適切な権限を付与する仕組みです。`,
        points: [
          {
            term: "任意アクセス制御（DAC）",
            description: "リソースの所有者が他のユーザーへのアクセス権限を設定する方式。WindowsやLinuxのファイルシステムで採用。"
          },
          {
            term: "強制アクセス制御（MAC）",
            description: "システムが定めたセキュリティポリシーに基づいてアクセスを制御する方式。軍事システムなどで使用。"
          },
          {
            term: "ロールベースアクセス制御（RBAC）",
            description: "ユーザーの役割（ロール）に基づいてアクセス権限を付与する方式。企業システムで広く採用。"
          }
        ]
      }
    ]
  },
  virus: {
    title: "コンピュータウィルスの脅威",
    sections: [
      {
        heading: "マルウェアの種類",
        content: `悪意のあるソフトウェア（マルウェア）には様々な種類があります。`,
        points: [
          {
            term: "コンピュータウィルス",
            description: "他のプログラムに寄生し、自己複製しながら感染を広げる悪意のあるプログラム。"
          },
          {
            term: "ワーム",
            description: "ネットワークを通じて自己複製し、単独で動作する悪意のあるプログラム。宿主プログラムを必要としない。"
          },
          {
            term: "トロイの木馬",
            description: "正常なプログラムに見せかけて侵入し、バックドアを開くなどの悪意のある動作をするプログラム。"
          },
          {
            term: "スパイウェア",
            description: "ユーザーの行動や個人情報を密かに収集し、外部に送信するプログラム。"
          },
          {
            term: "ランサムウェア",
            description: "ファイルを暗号化して使用不能にし、復号のために身代金を要求する悪意のあるプログラム。"
          },
          {
            term: "ルートキット",
            description: "システムの深い部分に潜伏し、自身の存在を隠蔽しながら不正な動作を行うプログラム。"
          }
        ]
      },
      {
        heading: "感染経路と予防策",
        content: `マルウェアの主な感染経路と、それぞれの予防策を理解しましょう。`,
        points: [
          {
            term: "メール添付ファイル",
            description: "不審なメールの添付ファイルは開かない。送信者を確認し、予期しない添付ファイルには注意。"
          },
          {
            term: "悪意のあるWebサイト",
            description: "信頼できないサイトへのアクセスを避ける。ブラウザのセキュリティ設定を適切に行う。"
          },
          {
            term: "USBメモリなどの外部メディア",
            description: "不明なUSBメモリは使用しない。自動実行機能を無効化する。"
          },
          {
            term: "ソフトウェアの脆弱性",
            description: "OSやアプリケーションを常に最新の状態に保つ。セキュリティパッチを速やかに適用。"
          }
        ]
      },
      {
        heading: "ウィルス対策ソフトウェア",
        content: `ウィルス対策ソフトの検出方法と機能を理解しましょう。`,
        points: [
          {
            term: "パターンマッチング法",
            description: "既知のウィルスのシグネチャ（パターン）と照合して検出する方法。定期的な定義ファイル更新が必要。"
          },
          {
            term: "ヒューリスティック法",
            description: "プログラムの振る舞いや特徴から、未知のウィルスを推測して検出する方法。"
          },
          {
            term: "振る舞い検知",
            description: "プログラムの実行時の動作を監視し、不審な動作を検出する方法。ゼロデイ攻撃にも対応可能。"
          },
          {
            term: "サンドボックス",
            description: "隔離された環境でプログラムを実行し、安全性を確認する技術。"
          }
        ]
      }
    ]
  },
  networkSecurity: {
    title: "ネットワークのセキュリティ対策",
    sections: [
      {
        heading: "ファイアウォール",
        content: `ネットワークの境界で不正なアクセスを防ぐ重要な防御システムです。`,
        points: [
          {
            term: "パケットフィルタリング型",
            description: "IPアドレスやポート番号などのヘッダ情報を基に通信を制御。高速だが詳細な制御は困難。"
          },
          {
            term: "アプリケーションゲートウェイ型",
            description: "アプリケーション層で動作し、プロトコルごとに詳細な制御が可能。プロキシサーバーとして機能。"
          },
          {
            term: "ステートフルインスペクション型",
            description: "通信の状態を記憶し、文脈に応じた制御を行う。現在の主流方式。"
          },
          {
            term: "次世代ファイアウォール（NGFW）",
            description: "従来の機能に加え、アプリケーション識別、IPS、URLフィルタリングなどを統合。"
          }
        ]
      },
      {
        heading: "侵入検知・防御システム",
        content: `ネットワークやシステムへの不正な侵入を検知・防御する仕組みです。`,
        points: [
          {
            term: "IDS（侵入検知システム）",
            description: "ネットワークやホストへの不正アクセスを検知し、管理者に通知するシステム。"
          },
          {
            term: "IPS（侵入防御システム）",
            description: "IDSの機能に加え、検知した攻撃を自動的にブロックする機能を持つシステム。"
          },
          {
            term: "NIDS/NIPS",
            description: "ネットワーク型のIDS/IPS。ネットワーク全体を監視。"
          },
          {
            term: "HIDS/HIPS",
            description: "ホスト型のIDS/IPS。個々のサーバーやPCを監視。"
          }
        ]
      },
      {
        heading: "VPNとセキュアな通信",
        content: `インターネット上で安全な通信を実現する技術です。`,
        points: [
          {
            term: "IPsec",
            description: "ネットワーク層（IP層）で暗号化を行うプロトコル。拠点間VPNでよく使用。"
          },
          {
            term: "SSL/TLS",
            description: "トランスポート層で暗号化を行うプロトコル。HTTPSやSSL-VPNで使用。"
          },
          {
            term: "SSL-VPN",
            description: "SSL/TLSを使用したVPN。Webブラウザから簡単に接続可能。"
          },
          {
            term: "L2TP/IPsec",
            description: "L2TPトンネリングとIPsec暗号化を組み合わせた方式。Windows標準サポート。"
          }
        ]
      },
      {
        heading: "DMZとネットワーク分離",
        content: `セキュリティレベルの異なるネットワークを適切に分離する設計です。`,
        points: [
          {
            term: "DMZ（非武装地帯）",
            description: "内部ネットワークと外部ネットワークの間に設置する緩衝地帯。公開サーバーなどを配置。"
          },
          {
            term: "VLAN",
            description: "物理的に同じネットワークを論理的に分割する技術。部門ごとのアクセス制御などに使用。"
          },
          {
            term: "ネットワークセグメンテーション",
            description: "ネットワークを複数のセグメントに分割し、被害の拡大を防ぐ設計。"
          },
          {
            term: "エアギャップ",
            description: "重要なシステムを物理的にネットワークから切り離す究極のセキュリティ対策。"
          }
        ]
      }
    ]
  },
  cryptography: {
    title: "暗号化技術とデジタル署名",
    sections: [
      {
        heading: "暗号化の基本",
        content: `情報を第三者に読めない形に変換し、機密性を保つ技術です。`,
        points: [
          {
            term: "平文と暗号文",
            description: "平文：暗号化前の読める状態のデータ。暗号文：暗号化後の読めない状態のデータ。"
          },
          {
            term: "暗号化と復号",
            description: "暗号化：平文を暗号文に変換。復号：暗号文を平文に戻す。"
          },
          {
            term: "鍵",
            description: "暗号化・復号に使用する秘密の情報。鍵の管理が暗号化の安全性を左右する。"
          }
        ]
      },
      {
        heading: "共通鍵暗号方式",
        content: `暗号化と復号に同じ鍵を使用する方式です。`,
        points: [
          {
            term: "DES（Data Encryption Standard）",
            description: "56ビットの鍵を使用する古い暗号方式。現在は安全性が不十分とされる。"
          },
          {
            term: "AES（Advanced Encryption Standard）",
            description: "128/192/256ビットの鍵を使用する現在の標準暗号方式。高速で安全。"
          },
          {
            term: "特徴",
            description: "処理速度が速い。大量のデータ暗号化に適する。鍵の配送問題がある。"
          },
          {
            term: "鍵配送問題",
            description: "送信者と受信者で同じ鍵を安全に共有する必要がある問題。"
          }
        ]
      },
      {
        heading: "公開鍵暗号方式",
        content: `暗号化と復号に異なる鍵のペアを使用する方式です。`,
        points: [
          {
            term: "RSA暗号",
            description: "素因数分解の困難性を利用した代表的な公開鍵暗号。電子署名にも使用。"
          },
          {
            term: "楕円曲線暗号（ECC）",
            description: "楕円曲線上の離散対数問題を利用。RSAより短い鍵長で同等の安全性。"
          },
          {
            term: "公開鍵と秘密鍵",
            description: "公開鍵：誰でも知ってよい鍵。暗号化に使用。秘密鍵：本人だけが持つ鍵。復号に使用。"
          },
          {
            term: "特徴",
            description: "鍵配送問題を解決。処理速度は共通鍵暗号より遅い。デジタル署名に利用可能。"
          }
        ]
      },
      {
        heading: "ハイブリッド暗号",
        content: `共通鍵暗号と公開鍵暗号の長所を組み合わせた方式です。`,
        points: [
          {
            term: "仕組み",
            description: "データは高速な共通鍵暗号で暗号化。共通鍵自体を公開鍵暗号で暗号化して送信。"
          },
          {
            term: "利点",
            description: "大量データの高速暗号化と安全な鍵配送を両立。SSL/TLSなどで採用。"
          }
        ]
      },
      {
        heading: "ハッシュ関数",
        content: `任意長のデータから固定長の値（ハッシュ値）を生成する一方向関数です。`,
        points: [
          {
            term: "MD5",
            description: "128ビットのハッシュ値を生成。現在は脆弱性があり非推奨。"
          },
          {
            term: "SHA-1",
            description: "160ビットのハッシュ値を生成。こちらも脆弱性があり非推奨。"
          },
          {
            term: "SHA-256/SHA-512",
            description: "SHA-2ファミリー。256ビット/512ビットのハッシュ値を生成。現在の推奨方式。"
          },
          {
            term: "特性",
            description: "同じ入力からは常に同じハッシュ値。わずかな変更で全く異なるハッシュ値。逆算は計算上不可能。"
          }
        ]
      },
      {
        heading: "デジタル署名",
        content: `電子文書の作成者と内容の正当性を証明する技術です。`,
        points: [
          {
            term: "仕組み",
            description: "送信者が秘密鍵で署名（暗号化）、受信者が公開鍵で検証（復号）。"
          },
          {
            term: "実現できること",
            description: "本人認証：秘密鍵を持つ本人が作成したことを証明。改ざん検知：内容が変更されていないことを確認。否認防止：後で「送っていない」と否定できない。"
          },
          {
            term: "実装方法",
            description: "メッセージのハッシュ値を秘密鍵で暗号化したものが署名。効率的で安全。"
          }
        ]
      },
      {
        heading: "PKI（公開鍵基盤）",
        content: `公開鍵暗号を安全に運用するための仕組みです。`,
        points: [
          {
            term: "認証局（CA）",
            description: "デジタル証明書を発行する信頼できる第三者機関。本人確認を行い証明書を発行。"
          },
          {
            term: "デジタル証明書",
            description: "公開鍵と所有者情報を結びつけ、CAが署名した電子的な証明書。"
          },
          {
            term: "証明書の検証",
            description: "CAの公開鍵で証明書の署名を検証。証明書チェーンをたどってルートCAまで確認。"
          },
          {
            term: "CRL（証明書失効リスト）",
            description: "無効になった証明書のリスト。定期的に確認が必要。"
          }
        ]
      }
    ]
  }
}

export const quizQuestions = [
  {
    id: 1,
    category: "networkThreats",
    question: "情報セキュリティの3要素（CIA）に含まれないものはどれか。",
    options: [
      "機密性（Confidentiality）",
      "完全性（Integrity）",
      "可用性（Availability）",
      "効率性（Efficiency）"
    ],
    correctAnswer: 3,
    explanation: "情報セキュリティの3要素は、機密性（Confidentiality）、完全性（Integrity）、可用性（Availability）です。効率性は含まれません。"
  },
  {
    id: 2,
    category: "networkThreats",
    question: "複数のコンピュータから同時に大量のパケットを送信してサービスを停止させる攻撃を何というか。",
    options: [
      "DoS攻撃",
      "DDoS攻撃",
      "SQLインジェクション",
      "クロスサイトスクリプティング"
    ],
    correctAnswer: 1,
    explanation: "DDoS攻撃（分散型サービス拒否攻撃）は、複数のコンピュータから同時に攻撃を行うことで、単一のDoS攻撃より防御が困難です。"
  },
  {
    id: 3,
    category: "authentication",
    question: "パスワードとICカードを組み合わせた認証は、次のうちどれに該当するか。",
    options: [
      "単要素認証",
      "多要素認証",
      "生体認証",
      "シングルサインオン"
    ],
    correctAnswer: 1,
    explanation: "パスワード（知識認証）とICカード（所持認証）という異なる要素を組み合わせているため、多要素認証に該当します。"
  },
  {
    id: 4,
    category: "authentication",
    question: "一度の認証で複数のシステムにアクセスできる仕組みを何というか。",
    options: [
      "多要素認証",
      "多段階認証",
      "シングルサインオン（SSO）",
      "ロールベースアクセス制御"
    ],
    correctAnswer: 2,
    explanation: "シングルサインオン（SSO）は、一度の認証で複数のシステムやアプリケーションにアクセスできる仕組みです。"
  },
  {
    id: 5,
    category: "virus",
    question: "他のプログラムに寄生せず、ネットワークを通じて自己複製するマルウェアはどれか。",
    options: [
      "コンピュータウィルス",
      "ワーム",
      "トロイの木馬",
      "スパイウェア"
    ],
    correctAnswer: 1,
    explanation: "ワームは宿主プログラムを必要とせず、ネットワークを通じて自己複製して感染を広げるマルウェアです。"
  },
  {
    id: 6,
    category: "virus",
    question: "ファイルを暗号化して身代金を要求するマルウェアを何というか。",
    options: [
      "スパイウェア",
      "ルートキット",
      "ランサムウェア",
      "キーロガー"
    ],
    correctAnswer: 2,
    explanation: "ランサムウェアは、ファイルを暗号化して使用不能にし、復号のために身代金（ransom）を要求する悪質なマルウェアです。"
  },
  {
    id: 7,
    category: "networkSecurity",
    question: "通信の状態を記憶し、文脈に応じた制御を行うファイアウォールの方式はどれか。",
    options: [
      "パケットフィルタリング型",
      "アプリケーションゲートウェイ型",
      "ステートフルインスペクション型",
      "プロキシ型"
    ],
    correctAnswer: 2,
    explanation: "ステートフルインスペクション型は、通信の状態を記憶し、セッションの文脈に応じた制御を行う現在主流の方式です。"
  },
  {
    id: 8,
    category: "networkSecurity",
    question: "内部ネットワークと外部ネットワークの間に設置する緩衝地帯を何というか。",
    options: [
      "VLAN",
      "DMZ",
      "VPN",
      "IDS"
    ],
    correctAnswer: 1,
    explanation: "DMZ（非武装地帯）は、内部と外部のネットワークの間に設置し、公開サーバーなどを配置する緩衝地帯です。"
  },
  {
    id: 9,
    category: "cryptography",
    question: "暗号化と復号に同じ鍵を使用する暗号方式はどれか。",
    options: [
      "公開鍵暗号方式",
      "共通鍵暗号方式",
      "ハイブリッド暗号方式",
      "デジタル署名"
    ],
    correctAnswer: 1,
    explanation: "共通鍵暗号方式（対称鍵暗号方式）は、暗号化と復号に同じ鍵を使用します。AESやDESが代表例です。"
  },
  {
    id: 10,
    category: "cryptography",
    question: "現在推奨される共通鍵暗号方式はどれか。",
    options: [
      "DES",
      "MD5",
      "AES",
      "SHA-1"
    ],
    correctAnswer: 2,
    explanation: "AES（Advanced Encryption Standard）は、128/192/256ビットの鍵を使用する現在の標準暗号方式です。"
  },
  {
    id: 11,
    category: "cryptography",
    question: "デジタル署名で実現できないものはどれか。",
    options: [
      "本人認証",
      "改ざん検知",
      "否認防止",
      "機密性の確保"
    ],
    correctAnswer: 3,
    explanation: "デジタル署名は本人認証、改ざん検知、否認防止を実現しますが、暗号化ではないため機密性の確保はできません。"
  },
  {
    id: 12,
    category: "networkThreats",
    question: "Webアプリケーションの入力フォームに不正なSQL文を入力する攻撃を何というか。",
    options: [
      "SQLインジェクション",
      "クロスサイトスクリプティング",
      "バッファオーバーフロー",
      "セッションハイジャック"
    ],
    correctAnswer: 0,
    explanation: "SQLインジェクションは、入力フォームに不正なSQL文を入力してデータベースを不正操作する攻撃手法です。"
  },
  {
    id: 13,
    category: "authentication",
    question: "ユーザーの役割に基づいてアクセス権限を付与する方式を何というか。",
    options: [
      "任意アクセス制御（DAC）",
      "強制アクセス制御（MAC）",
      "ロールベースアクセス制御（RBAC）",
      "属性ベースアクセス制御（ABAC）"
    ],
    correctAnswer: 2,
    explanation: "RBAC（Role-Based Access Control）は、ユーザーの役割（管理者、一般ユーザーなど）に応じて権限を付与する方式です。"
  },
  {
    id: 14,
    category: "virus",
    question: "既知のウィルスのパターンと照合して検出する方法を何というか。",
    options: [
      "ヒューリスティック法",
      "パターンマッチング法",
      "振る舞い検知",
      "サンドボックス"
    ],
    correctAnswer: 1,
    explanation: "パターンマッチング法は、ウィルスのシグネチャ（パターン）をデータベースと照合して検出する基本的な方法です。"
  },
  {
    id: 15,
    category: "networkSecurity",
    question: "ネットワーク層で暗号化を行い、拠点間VPNでよく使用されるプロトコルはどれか。",
    options: [
      "SSL/TLS",
      "IPsec",
      "SSH",
      "HTTPS"
    ],
    correctAnswer: 1,
    explanation: "IPsecはネットワーク層（IP層）で暗号化を行うプロトコルで、拠点間VPNの構築によく使用されます。"
  },
  {
    id: 16,
    category: "cryptography",
    question: "公開鍵暗号方式で、暗号化に使用する鍵はどれか。",
    options: [
      "秘密鍵",
      "公開鍵",
      "共通鍵",
      "セッション鍵"
    ],
    correctAnswer: 1,
    explanation: "公開鍵暗号方式では、送信者は受信者の公開鍵で暗号化し、受信者は自分の秘密鍵で復号します。"
  },
  {
    id: 17,
    category: "networkThreats",
    question: "肩越しにパスワードや機密情報を盗み見る手法を何というか。",
    options: [
      "フィッシング",
      "ショルダーハッキング",
      "トラッシング",
      "スニッフィング"
    ],
    correctAnswer: 1,
    explanation: "ショルダーハッキング（ショルダーサーフィン）は、物理的に肩越しに画面や入力を盗み見る単純だが効果的な手法です。"
  },
  {
    id: 18,
    category: "authentication",
    question: "指紋や顔認証などの身体的特徴を利用した認証を何というか。",
    options: [
      "知識認証",
      "所持認証",
      "生体認証",
      "行動認証"
    ],
    correctAnswer: 2,
    explanation: "生体認証（バイオメトリクス認証）は、指紋、顔、虹彩などの身体的特徴を利用した認証方式です。"
  },
  {
    id: 19,
    category: "virus",
    question: "システムの深い部分に潜伏し、自身の存在を隠蔽するマルウェアを何というか。",
    options: [
      "ワーム",
      "トロイの木馬",
      "ルートキット",
      "アドウェア"
    ],
    correctAnswer: 2,
    explanation: "ルートキットは、OSの深い部分に潜伏し、自身や他のマルウェアの存在を隠蔽する高度なマルウェアです。"
  },
  {
    id: 20,
    category: "cryptography",
    question: "デジタル証明書を発行する信頼できる第三者機関を何というか。",
    options: [
      "認証局（CA）",
      "登録局（RA）",
      "検証局（VA）",
      "タイムスタンプ局（TSA）"
    ],
    correctAnswer: 0,
    explanation: "認証局（Certificate Authority）は、本人確認を行い、デジタル証明書を発行する信頼できる第三者機関です。"
  }
]