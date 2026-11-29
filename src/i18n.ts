export const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'id', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭' },
] as const

export type LanguageCode = typeof languages[number]['code']

const translations: Record<string, Record<string, string>> = {
  en: {
    "VIEW": "VIEW",
    "OFFICIAL TOKEN SALE": "OFFICIAL TOKEN SALE",
    "CURRENT PHASE": "CURRENT PHASE",
    "PREVIOUS PHASE": "PREVIOUS PHASE",
    "Order": "Order",
    "expires": "expires",
    "Main navigation": "Main navigation",
    "USD / ARNOLD": "USD / ARNOLD",

    "YOUR REWARDS": "YOUR REWARDS",
    "EARNINGS SUMMARY": "EARNINGS SUMMARY",
    "CONFIRMED": "CONFIRMED",
    "TOTAL EARNED": "TOTAL EARNED",
    "TASK REWARDS": "TASK REWARDS",
    "MINING REWARDS": "MINING REWARDS",
    "Only confirmed rewards will appear here. Earnings history is not connected yet.": "Only confirmed rewards will appear here. Earnings history is not connected yet.",
    "COMMUNITY USERS · INITIAL BASELINE": "COMMUNITY USERS · INITIAL BASELINE",
    "REFERRAL PROGRAM": "REFERRAL PROGRAM",
    "Invite friends · Track eligible and pending referrals": "Invite friends · Track eligible and pending referrals",
    "Could not register the invitation": "Could not register the invitation",
    "Could not load referrals": "Could not load referrals",
    "Could not copy automatically. Press and hold the link to copy it.": "Could not copy automatically. Press and hold the link to copy it.",
    "LINK COPIED": "LINK COPIED",
    "COPY LINK": "COPY LINK",
    "SHARE ON TELEGRAM": "SHARE ON TELEGRAM",
    "Each friend who opens this link in Telegram will be linked to your invitation.": "Each friend who opens this link in Telegram will be linked to your invitation.",
    "Open the Mini App from Telegram to generate your personal invite link.": "Open the Mini App from Telegram to generate your personal invite link.",
    "OPEN @ArnoldMiningOfficialBot": "OPEN @ArnoldMiningOfficialBot",
    "TOTAL INVITED": "TOTAL INVITED",
    "People who registered using your link": "People who registered using your link",
    "ELIGIBLE": "ELIGIBLE",
    "Wallet confirmed and fee verified": "Wallet confirmed and fee verified",
    "NOT YET ELIGIBLE": "NOT YET ELIGIBLE",
    "Pending verification completion": "Pending verification completion",
    "ELIGIBILITY REQUIREMENTS": "ELIGIBILITY REQUIREMENTS",
    "An invitee becomes eligible only after confirming their wallet and completing the one-time 0.10 GRAM payment, securely verified on the blockchain.": "An invitee becomes eligible only after confirming their wallet and completing the one-time 0.10 GRAM payment, securely verified on the blockchain.",
    "Could not complete the operation": "Could not complete the operation",
    "Payment confirmed. Delivery is being verified.": "Payment confirmed. Delivery is being verified.",
    "Payment is still awaiting confirmation on TON.": "Payment is still awaiting confirmation on TON.",
    "Could not verify the payment": "Could not verify the payment",
    "TON Connect is not ready yet.": "TON Connect is not ready yet.",
    "Open ARNOLD from the official Telegram bot to validate your session.": "Open ARNOLD from the official Telegram bot to validate your session.",
    "Select one of the available packages: 0.10, 1, 3, 5, 10 or 50 GRAM.": "Select one of the available packages: 0.10, 1, 3, 5, 10 or 50 GRAM.",
    "Transfer sent. We are checking its confirmation on the TON network.": "Transfer sent. We are checking its confirmation on the TON network.",
    "Transfer detected or awaiting indexing. Tap “Verify payment” in a moment.": "Transfer detected or awaiting indexing. Tap “Verify payment” in a moment.",
    "Could not start the purchase": "Could not start the purchase",
    "Could not retrieve the quote": "Could not retrieve the quote",
    "Live quote unavailable. Please try again later.": "Live quote unavailable. Please try again later.",
    "BUY $ARNOLD": "BUY $ARNOLD",
    "PHASE": "PHASE",
    "ACTIVE": "ACTIVE",
    "SALE PREPARATION": "SALE PREPARATION",
    "Amount in GRAM · Choose a package": "Amount in GRAM · Choose a package",
    "You pay": "You pay",
    "GRAM price": "GRAM price",
    "ARNOLD price": "ARNOLD price",
    "You will receive approximately": "You will receive approximately",
    "Loading quote…": "Loading quote…",
    "Quote updated": "Quote updated",
    "The final amount is confirmed when the order is created.": "The final amount is confirmed when the order is created.",
    "WALLET CONNECTED": "WALLET CONNECTED",
    "CONNECT WALLET": "CONNECT WALLET",
    "PROCESSING…": "PROCESSING…",
    "VERIFY PAYMENT": "VERIFY PAYMENT",
    "CONTINUE PAYMENT": "CONTINUE PAYMENT",
    "PURCHASES NOT OPEN YET": "PURCHASES NOT OPEN YET",
    "Wallet connected. The purchase will request only the exact amount you confirm in your wallet.": "Wallet connected. The purchase will request only the exact amount you confirm in your wallet.",
    "Connect your TON wallet to buy when the sale opens.": "Connect your TON wallet to buy when the sale opens.",
    "SALE PHASES": "SALE PHASES",
    "AUTOMATIC PROGRESSION": "AUTOMATIC PROGRESSION",
    "PHASE ALLOCATION": "PHASE ALLOCATION",
    "ESTIMATED LISTING PRICE": "ESTIMATED LISTING PRICE",
    "Estimated reference only; this is not a guaranteed price or a listing promise.": "Estimated reference only; this is not a guaranteed price or a listing promise.",
    "The next phase will activate automatically once all 50,000 tokens in the current phase are sold and confirmed.": "The next phase will activate automatically once all 50,000 tokens in the current phase are sold and confirmed.",
    "A purchase can only start from an active order and requires on-chain payment confirmation before $ARNOLD is delivered.": "A purchase can only start from an active order and requires on-chain payment confirmation before $ARNOLD is delivered.",
    "ARNOLD MARKET": "ARNOLD MARKET",
    "CHART PREVIEW": "CHART PREVIEW",
    "INITIAL PRICE": "INITIAL PRICE",
    "Illustrative upward trend with pullbacks": "Illustrative upward trend with pullbacks",
    "Illustrative candlestick chart starting at 0.00003 US dollars": "Illustrative candlestick chart starting at 0.00003 US dollars",
    "START": "START",
    "PRICE MOVEMENT PREVIEW": "PRICE MOVEMENT PREVIEW",
    "LATEST": "LATEST",
    "MARKET CAP": "MARKET CAP",
    "LIQUIDITY": "LIQUIDITY",
    "Illustrative chart only. Candles and market figures are not connected to a live exchange or verified on-chain liquidity yet.": "Illustrative chart only. Candles and market figures are not connected to a live exchange or verified on-chain liquidity yet.",
    "STAKING": "STAKING",
    "Earn rewards by staking $ARNOLD": "Earn rewards by staking $ARNOLD",
    "Staking pools, lock periods and reward rates will be announced before launch.": "Staking pools, lock periods and reward rates will be announced before launch.",
    "USER POSITIONS": "USER POSITIONS",
    "Wallet ranking": "Wallet ranking",
    "RANK": "RANK",
    "NOT CONNECTED": "NOT CONNECTED",
    "Global user rankings will be enabled when the shared user database is connected.": "Global user rankings will be enabled when the shared user database is connected.",
    "WITHDRAWAL REQUIREMENTS": "WITHDRAWAL REQUIREMENTS",
    "Keep at least 1,000 $ARNOLD in your connected wallet to qualify. This balance is not deducted from your withdrawal.": "Keep at least 1,000 $ARNOLD in your connected wallet to qualify. This balance is not deducted from your withdrawal.",
    "WITHDRAWALS COMING SOON": "WITHDRAWALS COMING SOON",
    "RETRY BALANCE": "RETRY BALANCE",
    "CHANGE WALLET": "CHANGE WALLET",
    "MARKET.": "MARKET.",
    "MINING": "MINING",
    "CLAIM": "CLAIM"
  },
  es: {
    "VIEW": "VER",
    "OFFICIAL TOKEN SALE": "VENTA OFICIAL DEL TOKEN",
    "CURRENT PHASE": "FASE ACTUAL",
    "PREVIOUS PHASE": "FASE ANTERIOR",
    "FINAL PHASE": "FASE FINAL",
    "NEXT PHASE": "SIGUIENTE FASE",
    "Order": "Orden",
    "expires": "vence",
    "Main navigation": "Navegación principal",
    "USD / ARNOLD": "USD / ARNOLD",

    "YOUR REWARDS": "TUS RECOMPENSAS",
    "EARNINGS SUMMARY": "RESUMEN DE GANANCIAS",
    "CONFIRMED": "CONFIRMADO",
    "TOTAL EARNED": "TOTAL GANADO",
    "TASK REWARDS": "RECOMPENSAS DE TAREAS",
    "MINING REWARDS": "RECOMPENSAS DE MINERÍA",
    "Only confirmed rewards will appear here. Earnings history is not connected yet.": "Aquí aparecerán únicamente las recompensas confirmadas. El historial de ganancias aún no está conectado.",
    "COMMUNITY USERS · INITIAL BASELINE": "USUARIOS DE LA COMUNIDAD · CIFRA INICIAL",
    "REFERRAL PROGRAM": "PROGRAMA DE REFERIDOS",
    "Invite friends · Track eligible and pending referrals": "Invita amigos · Consulta los referidos elegibles y pendientes",
    "Could not register the invitation": "No se pudo registrar la invitación",
    "Could not load referrals": "No se pudieron cargar los referidos",
    "Could not copy automatically. Press and hold the link to copy it.": "No se pudo copiar automáticamente. Mantén pulsado el enlace para copiarlo.",
    "LINK COPIED": "ENLACE COPIADO",
    "COPY LINK": "COPIAR ENLACE",
    "SHARE ON TELEGRAM": "COMPARTIR POR TELEGRAM",
    "Each friend who opens this link in Telegram will be linked to your invitation.": "Cada amigo que abra este enlace desde Telegram quedará asociado a tu invitación.",
    "Open the Mini App from Telegram to generate your personal invite link.": "Abre la Mini App desde Telegram para generar tu enlace personal de invitación.",
    "OPEN @ArnoldMiningOfficialBot": "ABRIR @ArnoldMiningOfficialBot",
    "TOTAL INVITED": "TOTAL DE INVITADOS",
    "People who registered using your link": "Personas que se registraron con tu enlace",
    "ELIGIBLE": "ELEGIBLES",
    "Wallet confirmed and fee verified": "Billetera confirmada y tarifa verificada",
    "NOT YET ELIGIBLE": "AÚN NO ELEGIBLES",
    "Pending verification completion": "Pendientes de completar la verificación",
    "ELIGIBILITY REQUIREMENTS": "REQUISITOS DE ELEGIBILIDAD",
    "An invitee becomes eligible only after confirming their wallet and completing the one-time 0.10 GRAM payment, securely verified on the blockchain.": "Un invitado será elegible únicamente después de confirmar su billetera y completar el pago único de 0.10 GRAM, verificado de forma segura en la blockchain.",
    "Could not complete the operation": "No se pudo completar la operación",
    "Payment confirmed. Delivery is being verified.": "Pago confirmado. La entrega está siendo verificada.",
    "Payment is still awaiting confirmation on TON.": "El pago aún está pendiente de confirmación en TON.",
    "Could not verify the payment": "No se pudo verificar el pago",
    "TON Connect is not ready yet.": "La conexión con TON Connect todavía no está lista.",
    "Open ARNOLD from the official Telegram bot to validate your session.": "Abre ARNOLD desde el bot oficial de Telegram para validar tu sesión.",
    "Select one of the available packages: 0.10, 1, 3, 5, 10 or 50 GRAM.": "Selecciona uno de los paquetes disponibles: 0.10, 1, 3, 5, 10 o 50 GRAM.",
    "Transfer sent. We are checking its confirmation on the TON network.": "Transferencia enviada. Estamos comprobando su confirmación en la red TON.",
    "Transfer detected or awaiting indexing. Tap “Verify payment” in a moment.": "Transferencia detectada o pendiente de indexación. Pulsa «Verificar pago» en unos instantes.",
    "Could not start the purchase": "No se pudo iniciar la compra",
    "Could not retrieve the quote": "No se pudo obtener la cotización",
    "Live quote unavailable. Please try again later.": "Cotización en vivo no disponible. Inténtalo de nuevo más tarde.",
    "BUY $ARNOLD": "COMPRA $ARNOLD",
    "PHASE": "FASE",
    "ACTIVE": "ACTIVA",
    "SALE PREPARATION": "VENTA EN PREPARACIÓN",
    "Amount in GRAM · Choose a package": "Cantidad en GRAM · Elige un paquete",
    "You pay": "Pagas",
    "GRAM price": "Precio de GRAM",
    "ARNOLD price": "Precio de ARNOLD",
    "You will receive approximately": "Recibirías aproximadamente",
    "Loading quote…": "Consultando cotización…",
    "Quote updated": "Cotización actualizada",
    "The final amount is confirmed when the order is created.": "El importe final se confirma al crear la orden.",
    "WALLET CONNECTED": "BILLETERA CONECTADA",
    "CONNECT WALLET": "CONECTAR BILLETERA",
    "PROCESSING…": "PROCESANDO…",
    "VERIFY PAYMENT": "VERIFICAR PAGO",
    "CONTINUE PAYMENT": "CONTINUAR PAGO",
    "PURCHASES NOT OPEN YET": "COMPRAS TODAVÍA CERRADAS",
    "Wallet connected. The purchase will request only the exact amount you confirm in your wallet.": "Billetera conectada. La compra solo solicitará la cantidad exacta que confirmes en tu wallet.",
    "Connect your TON wallet to buy when the sale opens.": "Conecta tu billetera TON para comprar cuando la venta esté abierta.",
    "SALE PHASES": "FASES DE LA VENTA",
    "AUTOMATIC PROGRESSION": "PROGRESIÓN AUTOMÁTICA",
    "PHASE ALLOCATION": "ASIGNACIÓN DE FASE",
    "ESTIMATED LISTING PRICE": "PRECIO ESTIMADO DE LISTADO",
    "Estimated reference only; this is not a guaranteed price or a listing promise.": "Referencia estimada; no representa un precio garantizado ni una promesa de listado.",
    "The next phase will activate automatically once all 50,000 tokens in the current phase are sold and confirmed.": "La siguiente fase se activará automáticamente cuando se vendan y confirmen los 50,000 tokens de la fase actual.",
    "A purchase can only start from an active order and requires on-chain payment confirmation before $ARNOLD is delivered.": "La compra solo puede iniciarse desde una orden activa y requiere confirmar el pago en la blockchain antes de entregar los $ARNOLD.",
    "ARNOLD MARKET": "ARNOLD MARKET",
    "CHART PREVIEW": "VISTA PREVIA DEL GRÁFICO",
    "INITIAL PRICE": "PRECIO INICIAL",
    "Illustrative upward trend with pullbacks": "Tendencia ilustrativa al alza con retrocesos",
    "Illustrative candlestick chart starting at 0.00003 US dollars": "Gráfico de velas ilustrativo con precio inicial de 0.00003 dólares",
    "START": "INICIO",
    "PRICE MOVEMENT PREVIEW": "VISTA PREVIA DEL MOVIMIENTO DEL PRECIO",
    "LATEST": "ACTUAL",
    "MARKET CAP": "CAPITALIZACIÓN DE MERCADO",
    "LIQUIDITY": "LIQUIDEZ",
    "Illustrative chart only. Candles and market figures are not connected to a live exchange or verified on-chain liquidity yet.": "Gráfico ilustrativo. Las velas y cifras del mercado aún no están conectadas a un exchange ni a liquidez verificada en la blockchain.",
    "STAKING": "STAKING",
    "Earn rewards by staking $ARNOLD": "Gana recompensas al hacer staking de $ARNOLD",
    "Staking pools, lock periods and reward rates will be announced before launch.": "Los pools de staking, períodos de bloqueo y tasas de recompensa se anunciarán antes del lanzamiento.",
    "USER POSITIONS": "POSICIONES DE USUARIOS",
    "Wallet ranking": "Clasificación de billeteras",
    "RANK": "RANGO",
    "NOT CONNECTED": "NO CONECTADA",
    "Global user rankings will be enabled when the shared user database is connected.": "La clasificación global de usuarios se habilitará cuando se conecte la base de datos compartida.",
    "WITHDRAWAL REQUIREMENTS": "REQUISITOS DE RETIRO",
    "Keep at least 1,000 $ARNOLD in your connected wallet to qualify. This balance is not deducted from your withdrawal.": "Mantén al menos 1,000 $ARNOLD en tu billetera conectada para ser elegible. Este saldo no se descuenta de tu retiro.",
    "WITHDRAWALS COMING SOON": "RETIROS PRÓXIMAMENTE",
    "RETRY BALANCE": "VOLVER A CONSULTAR SALDO",
    "CHANGE WALLET": "CAMBIAR BILLETERA",
    "MARKET.": "MERCADO.",
    "MINING": "MINERÍA",
    "CLAIM": "RECLAMAR",
    Mining:'Minería',Tasks:'Tareas',Referrals:'Referidos',Wallet:'Billetera',Market:'Mercado',P2P:'P2P',
    'THE DAILY GRIND':'MINERÍA DIARIA','MAKE YOUR':'HAZ QUE TUS',HOLDINGS:'TENENCIAS','WORK.':'TRABAJEN.',
    'Mine $ARNOLD every 24 hours. Stay active, stack rewards.':'Mina $ARNOLD cada 24 horas. Mantente activo y acumula recompensas.',
    'Mining is not active yet. Your rewards and wallet eligibility will be verified securely before the first cycle begins.':'La minería aún no está activa. Tus recompensas y la elegibilidad de tu billetera se verificarán de forma segura antes del primer ciclo.',
    'BASE REWARD':'RECOMPENSA BASE','Per completed 24-hour cycle':'Por cada ciclo completado de 24 horas','CYCLE':'CICLO','HOURS':'HORAS','MINUTES':'MINUTOS','SECONDS':'SEGUNDOS','One manual cycle at a time':'Un ciclo manual a la vez',
    'MINING STATION':'ESTACIÓN DE MINERÍA','MINING SESSION':'SESIÓN DE MINERÍA','NOT ACTIVE':'NO ACTIVA','MINING WILL OPEN SOON':'LA MINERÍA ABRIRÁ PRONTO','NOT STARTED':'NO INICIADO','BASE CYCLE REWARD':'RECOMPENSA BASE DEL CICLO','Initial reward before holding bonuses':'Recompensa inicial antes de las bonificaciones por tenencia','MINING COMING SOON':'MINERÍA PRÓXIMAMENTE','Mining remains disabled until all security checks are completed.':'La minería seguirá desactivada hasta completar todas las verificaciones de seguridad.','Total supply: 1,000,000 $ARNOLD · Mining allocation: 500,000 $ARNOLD':'Suministro total: 1,000,000 $ARNOLD · Reserva de minería: 500,000 $ARNOLD',
    'EARN MORE $ARNOLD':'GANA MÁS $ARNOLD','DAILY':'TAREAS','TASKS.':'DIARIAS.','REWARD TASKS':'TAREAS CON RECOMPENSA','Complete activities to earn additional rewards.':'Completa actividades para ganar recompensas adicionales.','TASKS COMING SOON':'TAREAS PRÓXIMAMENTE','Available tasks and their rewards will be published here.':'Aquí se publicarán las tareas disponibles y sus recompensas.',
    'GROW THE COMMUNITY':'HAZ CRECER LA COMUNIDAD','INVITE.':'INVITA.','EARN.':'GANA.','5% LIFETIME REFERRAL REWARD':'5% DE RECOMPENSA DE REFERIDOS DE POR VIDA','Earn 5% of eligible mining rewards generated by your direct referrals, subject to the referral reserve.':'Gana el 5% de las recompensas de minería elegibles generadas por tus referidos directos, sujeto a la reserva de referidos.','YOUR REFERRALS':'TUS REFERIDOS','PENDING REWARDS':'RECOMPENSAS PENDIENTES','Telegram account required':'Se requiere una cuenta de Telegram','REFERRAL DASHBOARD SOON':'PANEL DE REFERIDOS PRÓXIMAMENTE','Your personal invite link and referral history will appear here after Telegram verification is connected.':'Tu enlace personal de invitación y el historial de referidos aparecerán aquí cuando se conecte la verificación de Telegram.',

    'ARNOLD TOKEN BALANCE':'SALDO DEL TOKEN ARNOLD',
    'LOADING BALANCE':'CARGANDO SALDO...',
    'Connect your TON wallet to view your $ARNOLD balance.':'Conecta tu billetera TON para ver tu saldo de $ARNOLD.',
    'Unable to load token balance. Please try again.':'No se pudo cargar el saldo del token. Inténtalo de nuevo.',
    'WITHDRAW':'RETIRAR','DRAW.':'.',
    'WITHDRAW YOUR REWARDS':'RETIRA TUS RECOMPENSAS','Meet the wallet balance and minimum withdrawal requirements before requesting a withdrawal.':'Cumple los requisitos de saldo en la billetera y de retiro mínimo antes de solicitar un retiro.',
    'Minimum balance in connected wallet':'Saldo mínimo en la billetera conectada','Minimum withdrawal amount':'Monto mínimo de retiro','Withdrawal fee':'Comisión de retiro','The 1,000 $ARNOLD wallet balance is an eligibility requirement and is not deducted from your withdrawal.':'Los 1,000 $ARNOLD en la billetera son un requisito de elegibilidad y no se descuentan de tu retiro.',
    'EXAMPLE':'EJEMPLO','Fee (5%)':'Comisión (5%)','You receive':'Recibes','Withdrawals will remain disabled until secure on-chain transaction validation is implemented.':'Los retiros permanecerán desactivados hasta implementar la validación segura de transacciones en la cadena.',
    'REFERRAL ELIGIBILITY':'ELEGIBILIDAD DE REFERIDOS','A referral only becomes eligible after connecting and verifying a TON wallet.':'Un referido solo será elegible después de conectar y verificar una billetera TON.','Each TON wallet can verify only one account. Unverified referrals do not generate rewards.':'Cada billetera TON podrá verificar una sola cuenta. Los referidos sin verificar no generarán recompensas.','Wallet proof and duplicate-wallet checks will be enforced by the secure verification system.':'La prueba de propiedad de la billetera y la detección de billeteras duplicadas serán aplicadas por el sistema de verificación seguro.',

    'YOUR TON ACCOUNT':'TU CUENTA TON','YOUR':'TU','WALLET.':'BILLETERA.','TON WALLET':'BILLETERA TON','Connect your TON wallet to verify $ARNOLD holdings and access eligible features.':'Conecta tu billetera TON para verificar tus $ARNOLD y acceder a las funciones disponibles.','WALLET CONNECT COMING SOON':'CONEXIÓN DE BILLETERA PRÓXIMAMENTE','Minimum balance for withdrawals':'Saldo mínimo para retiros','Minimum withdrawal':'Retiro mínimo','One-time verification':'Verificación única','The verification payment and withdrawals are not enabled until on-chain transaction validation is implemented.':'El pago de verificación y los retiros no estarán habilitados hasta implementar la validación de transacciones en la cadena.',
    'OFFICIAL ARNOLD STORE':'TIENDA OFICIAL ARNOLD','THE':'EL','BUY $ARNOLD DIRECTLY':'COMPRA $ARNOLD DIRECTAMENTE','Official token listings, purchase amounts and prices will be displayed here.':'Aquí se mostrarán los listados oficiales del token, las cantidades de compra y los precios.','Official token · TON':'Token oficial · TON','NOT LISTED':'NO LISTADO','OFFICIAL MARKET COMING SOON':'MERCADO OFICIAL PRÓXIMAMENTE','The administrator will publish token quantities and prices here. Purchases will open only after the TON sale contract is deployed and tested.':'El administrador publicará aquí las cantidades y los precios del token. Las compras se abrirán cuando el contrato de venta en TON esté desplegado y probado.',
    'PEER-TO-PEER TRADING':'COMERCIO ENTRE USUARIOS','COMING SOON':'PRÓXIMAMENTE','Trade $ARNOLD directly with other community members. User listings and peer-to-peer orders will arrive in the next phase.':'Intercambia $ARNOLD directamente con otros miembros de la comunidad. Los anuncios y las órdenes entre usuarios llegarán en la próxima fase.','P2P TRADING IS NOT ACTIVE':'EL COMERCIO P2P NO ESTÁ ACTIVO','EARLY BUILD · LIVE FEATURES DISABLED':'VERSIÓN INICIAL · FUNCIONES DESACTIVADAS','Select language':'Seleccionar idioma','MUSIC ON':'MÚSICA ACTIVADA','MUSIC OFF':'MÚSICA DESACTIVADA','CONNECT TON WALLET':'CONECTAR BILLETERA TON','DISCONNECT WALLET':'DESCONECTAR BILLETERA','LOADING WALLET CONNECT':'CARGANDO CONEXIÓN','CONNECTED ADDRESS':'DIRECCIÓN CONECTADA',
    'WALLET VERIFICATION':'VERIFICACIÓN DE BILLETERA','One-time payment':'Pago único','Verification fee':'Tarifa de verificación','Pay 0.10 GRAM from your connected wallet to complete the verification request.':'Paga 0.10 GRAM desde tu billetera conectada para completar la solicitud de verificación.','WAITING FOR WALLET':'ESPERANDO LA BILLETERA','PAY 0.10 GRAM':'PAGAR 0.10 GRAM','Payment submitted. Verification will be completed after on-chain confirmation.':'Pago enviado. La verificación se completará después de confirmar la transacción en la cadena.','Payment was cancelled in your wallet.':'Cancelaste el pago en tu billetera.','Payment could not be sent. Please reconnect and try again.':'No se pudo enviar el pago. Vuelve a conectar tu billetera e inténtalo de nuevo.','PAYMENT DESTINATION':'BILLETERA RECEPTORA',
    'OFFICIAL ARNOLD TOKEN SALE':'VENTA OFICIAL DEL TOKEN ARNOLD',
    'BUY $ARNOLD IN FOUR PHASES':'COMPRA $ARNOLD EN CUATRO FASES',
    'Four sale phases with automatic price progression after each phase is sold out.':'Cuatro fases de venta con aumento automático del precio al agotarse cada fase.',
    
    'NOT OPEN YET':'AÚN NO ABIERTA',
    'TOTAL SALE ALLOCATION':'ASIGNACIÓN TOTAL DE VENTA',
    'PHASES':'FASES',
    
    'CURRENT CONFIGURATION':'CONFIGURACIÓN INICIAL',
    
    
    'AVAILABLE TOKENS':'TOKENS DISPONIBLES',
    
    'STON.fi':'STON.fi',
    'Estimated reference only. This is not a guaranteed listing or future market price.':'Referencia estimada únicamente. No garantiza el listado ni el precio futuro de mercado.',
    'The next phase will activate automatically only after all 50,000 tokens in the current phase have been sold and confirmed on-chain.':'La siguiente fase se activará automáticamente solo cuando los 50,000 tokens de la fase actual se hayan vendido y confirmado en la blockchain.',
    'Purchases are not enabled yet. The payment verification and automatic token delivery system must be tested before the sale opens.':'Las compras aún no están habilitadas. El sistema de verificación de pagos y entrega automática de tokens debe probarse antes de abrir la venta.'
  },
  id: {
    Mining:'Penambangan',Tasks:'Tugas',Referrals:'Referral',Wallet:'Dompet',Market:'Pasar',P2P:'P2P',
    HOLDINGS:'KEPEMILIKAN', 
    
    
    
    
    
    
    
    
    },
  ru: {
    Mining:'Майнинг',Tasks:'Задания',Referrals:'Рефералы',Wallet:'Кошелёк',Market:'Маркет',P2P:'P2P',
    HOLDINGS:'АКТИВЫ', 
    
    
    
    
    
    
    
    
    },
  ko: {
    Mining:'채굴',Tasks:'작업',Referrals:'추천',Wallet:'지갑',Market:'마켓',P2P:'P2P',
    'HOLDINGS':'활용해',
    
    
    
    
    
    
    
    
    },
  'zh-CN': {
    Mining:'挖矿',Tasks:'任务',Referrals:'推荐',Wallet:'钱包',Market:'市场',P2P:'点对点',
    
    
    
    
    
    
    
    
    
    },
  'zh-TW': {
    Mining:'挖礦',Tasks:'任務',Referrals:'推薦',Wallet:'錢包',Market:'市場',P2P:'點對點',
    
    
    
    
    
    
    
    
    
    },
  pt: {
    Mining:'Mineração',Tasks:'Tarefas',Referrals:'Indicações',Wallet:'Carteira',Market:'Mercado',P2P:'P2P',
    
    
    
    
    
    
    
    
    
    },
  fr: {
    Mining:'Minage',Tasks:'Tâches',Referrals:'Parrainage',Wallet:'Portefeuille',Market:'Marché',P2P:'P2P',
    
    
    
    
    
    
    
    
    
    },
  de: {
    Mining:'Mining',Tasks:'Aufgaben',Referrals:'Empfehlungen',Wallet:'Wallet',Market:'Markt',P2P:'P2P',
    
    
    
    
    
    
    
    
    
    },
  tr: {
    Mining:'Madencilik',Tasks:'Görevler',Referrals:'Referanslar',Wallet:'Cüzdan',Market:'Pazar',P2P:'P2P',
    
    
    
    
    
    
    
    
    
    },
  vi: {
    Mining:'Đào coin',Tasks:'Nhiệm vụ',Referrals:'Giới thiệu',Wallet:'Ví',Market:'Thị trường',P2P:'P2P',
    
    
    
    
    
    
    
    
    
    },
  hi: {
    Mining:'माइनिंग',Tasks:'कार्य',Referrals:'रेफ़रल',Wallet:'वॉलेट',Market:'बाज़ार',P2P:'पी2पी',
    
    
    
    
    
    
    
    
    
    },
  ar: {
    Mining:'التعدين',Tasks:'المهام',Referrals:'الإحالات',Wallet:'المحفظة',Market:'السوق',P2P:'تداول مباشر',
    'THE DAILY GRIND':'التعدين اليومي','MAKE YOUR':'اجعل أصولك','HOLDINGS':'المحتفظ بها','WORK.':'تعمل لصالحك.',
    'Mine $ARNOLD every 24 hours. Stay active, stack rewards.':'عدّن $ARNOLD كل 24 ساعة. حافظ على نشاطك واجمع المكافآت.',
    'Mining is not active yet. Your rewards and wallet eligibility will be verified securely before the first cycle begins.':'التعدين غير نشط بعد. سيتم التحقق بأمان من مكافآتك وأهلية محفظتك قبل بدء الدورة الأولى.',
    'BASE REWARD':'المكافأة الأساسية','Per completed 24-hour cycle':'لكل دورة مكتملة مدتها 24 ساعة','CYCLE':'الدورة','HOURS':'ساعات','MINUTES':'دقائق','SECONDS':'ثوانٍ','One manual cycle at a time':'دورة يدوية واحدة في كل مرة',
    'MINING STATION':'محطة التعدين','MINING SESSION':'جلسة التعدين','NOT ACTIVE':'غير نشط','MINING WILL OPEN SOON':'سيبدأ التعدين قريباً','NOT STARTED':'لم يبدأ','BASE CYCLE REWARD':'مكافأة الدورة الأساسية','Initial reward before holding bonuses':'المكافأة الأولية قبل مكافآت الرصيد','MINING COMING SOON':'التعدين قريباً','Mining remains disabled until all security checks are completed.':'سيظل التعدين معطلاً حتى اكتمال جميع فحوصات الأمان.','Total supply: 1,000,000 $ARNOLD · Mining allocation: 500,000 $ARNOLD':'إجمالي المعروض: 1,000,000 $ARNOLD · مخصص التعدين: 500,000 $ARNOLD',
    'EARN MORE $ARNOLD':'اكسب المزيد من $ARNOLD','DAILY':'المهام','TASKS.':'اليومية.','REWARD TASKS':'مهام بمكافآت','Complete activities to earn additional rewards.':'أكمل الأنشطة للحصول على مكافآت إضافية.','TASKS COMING SOON':'المهام قريباً','Available tasks and their rewards will be published here.':'سيتم نشر المهام المتاحة ومكافآتها هنا.',
    'GROW THE COMMUNITY':'نمّ المجتمع','INVITE.':'ادعُ.','EARN.':'واكسب.','5% LIFETIME REFERRAL REWARD':'مكافأة إحالة مدى الحياة 5٪','Earn 5% of eligible mining rewards generated by your direct referrals, subject to the referral reserve.':'اكسب 5٪ من مكافآت التعدين المؤهلة التي يحققها المدعوون المباشرون، وفقاً لاحتياطي الإحالات.','YOUR REFERRALS':'إحالاتك','PENDING REWARDS':'المكافآت المعلقة','Telegram account required':'يتطلب حساب Telegram','REFERRAL DASHBOARD SOON':'لوحة الإحالات قريباً','Your personal invite link and referral history will appear here after Telegram verification is connected.':'سيظهر رابط دعوتك وسجل الإحالات هنا بعد ربط التحقق من Telegram.',
    'YOUR TON ACCOUNT':'حساب TON الخاص بك','YOUR':'محفظتك','WALLET.':'الخاصة.','TON WALLET':'محفظة TON','Connect your TON wallet to verify $ARNOLD holdings and access eligible features.':'اربط محفظة TON للتحقق من رصيد $ARNOLD والوصول إلى الميزات المتاحة.','WALLET CONNECT COMING SOON':'ربط المحفظة قريباً','Minimum balance for withdrawals':'الحد الأدنى للرصيد للسحب','Minimum withdrawal':'الحد الأدنى للسحب','One-time verification':'تحقق لمرة واحدة','The verification payment and withdrawals are not enabled until on-chain transaction validation is implemented.':'لن يتم تفعيل دفعة التحقق والسحب حتى تنفيذ التحقق من المعاملات على السلسلة.',
    'OFFICIAL ARNOLD STORE':'متجر ARNOLD الرسمي','THE':'السوق','MARKET.':'الرسمي.','BUY $ARNOLD DIRECTLY':'اشترِ $ARNOLD مباشرة','Official token listings, purchase amounts and prices will be displayed here.':'ستظهر هنا قوائم الرموز الرسمية وكميات الشراء والأسعار.','Official token · TON':'الرمز الرسمي · TON','NOT LISTED':'غير مدرج','OFFICIAL MARKET COMING SOON':'السوق الرسمي قريباً','The administrator will publish token quantities and prices here. Purchases will open only after the TON sale contract is deployed and tested.':'سينشر المسؤول كميات الرموز وأسعارها هنا. ستبدأ المشتريات بعد نشر عقد البيع على TON واختباره.',
    'PEER-TO-PEER TRADING':'التداول بين المستخدمين','COMING SOON':'قريباً','Trade $ARNOLD directly with other community members. User listings and peer-to-peer orders will arrive in the next phase.':'تداول $ARNOLD مباشرة مع أعضاء المجتمع. ستتوفر الإعلانات وطلبات التداول في المرحلة التالية.','P2P TRADING IS NOT ACTIVE':'تداول P2P غير نشط','EARLY BUILD · LIVE FEATURES DISABLED':'إصدار أولي · الميزات معطلة','Select language':'اختر اللغة'
  },
  ja: {
    Mining:'マイニング',Tasks:'タスク',Referrals:'紹介',Wallet:'ウォレット',Market:'マーケット',P2P:'P2P',
    'THE DAILY GRIND':'デイリーマイニング','MAKE YOUR':'保有資産を','HOLDINGS':'活用して','WORK.':'報酬を獲得。',
    'Mine $ARNOLD every 24 hours. Stay active, stack rewards.':'24時間ごとに$ARNOLDをマイニング。継続して報酬を貯めましょう。',
    'Mining is not active yet. Your rewards and wallet eligibility will be verified securely before the first cycle begins.':'マイニングはまだ有効ではありません。最初のサイクル開始前に報酬とウォレットの資格を安全に確認します。',
    'BASE REWARD':'基本報酬','Per completed 24-hour cycle':'24時間サイクル完了ごと','CYCLE':'サイクル','HOURS':'時間','MINUTES':'分','SECONDS':'秒','One manual cycle at a time':'手動サイクルは一度に1回',
    'MINING STATION':'マイニングステーション','MINING SESSION':'マイニングセッション','NOT ACTIVE':'停止中','MINING WILL OPEN SOON':'まもなくマイニング開始','NOT STARTED':'未開始','BASE CYCLE REWARD':'サイクル基本報酬','Initial reward before holding bonuses':'保有ボーナス適用前の初期報酬','MINING COMING SOON':'マイニング近日公開','Mining remains disabled until all security checks are completed.':'すべてのセキュリティ確認が完了するまでマイニングは無効です。','Total supply: 1,000,000 $ARNOLD · Mining allocation: 500,000 $ARNOLD':'総供給量：1,000,000 $ARNOLD · マイニング割当：500,000 $ARNOLD',
    'EARN MORE $ARNOLD':'$ARNOLDをもっと獲得','DAILY':'デイリー','TASKS.':'タスク。','REWARD TASKS':'報酬タスク','Complete activities to earn additional rewards.':'アクティビティを完了して追加報酬を獲得しましょう。','TASKS COMING SOON':'タスク近日公開','Available tasks and their rewards will be published here.':'利用可能なタスクと報酬はこちらに掲載されます。',
    'GROW THE COMMUNITY':'コミュニティを拡大','INVITE.':'招待して','EARN.':'獲得しよう。','5% LIFETIME REFERRAL REWARD':'生涯紹介報酬 5%','Earn 5% of eligible mining rewards generated by your direct referrals, subject to the referral reserve.':'紹介準備金の範囲内で、直接紹介したユーザーの対象マイニング報酬の5%を獲得できます。','YOUR REFERRALS':'あなたの紹介','PENDING REWARDS':'保留中の報酬','Telegram account required':'Telegramアカウントが必要です','REFERRAL DASHBOARD SOON':'紹介ダッシュボード近日公開','Your personal invite link and referral history will appear here after Telegram verification is connected.':'Telegram認証の接続後、個人招待リンクと紹介履歴が表示されます。',
    'YOUR TON ACCOUNT':'あなたのTONアカウント','YOUR':'あなたの','WALLET.':'ウォレット。','TON WALLET':'TONウォレット','Connect your TON wallet to verify $ARNOLD holdings and access eligible features.':'TONウォレットを接続して$ARNOLD保有量を確認し、対象機能を利用しましょう。','WALLET CONNECT COMING SOON':'ウォレット接続近日公開','Minimum balance for withdrawals':'出金に必要な最低残高','Minimum withdrawal':'最低出金額','One-time verification':'初回のみの認証','The verification payment and withdrawals are not enabled until on-chain transaction validation is implemented.':'オンチェーン取引検証が実装されるまで、認証支払いと出金は有効になりません。',
    'OFFICIAL ARNOLD STORE':'ARNOLD公式ストア','THE':'公式','MARKET.':'マーケット。','BUY $ARNOLD DIRECTLY':'$ARNOLDを直接購入','Official token listings, purchase amounts and prices will be displayed here.':'公式トークンの掲載情報、購入数量、価格がここに表示されます。','Official token · TON':'公式トークン · TON','NOT LISTED':'未掲載','OFFICIAL MARKET COMING SOON':'公式マーケット近日公開','The administrator will publish token quantities and prices here. Purchases will open only after the TON sale contract is deployed and tested.':'管理者がトークン数量と価格を掲載します。TON販売コントラクトの展開とテスト後に購入が開始されます。',
    'PEER-TO-PEER TRADING':'ユーザー間取引','COMING SOON':'近日公開','Trade $ARNOLD directly with other community members. User listings and peer-to-peer orders will arrive in the next phase.':'コミュニティメンバーと$ARNOLDを直接取引できます。出品とP2P注文は次の段階で提供されます。','P2P TRADING IS NOT ACTIVE':'P2P取引は無効です','EARLY BUILD · LIVE FEATURES DISABLED':'初期版 · 機能は無効です','Select language':'言語を選択'
  },
  th: {
    Mining:'ขุดเหรียญ',Tasks:'ภารกิจ',Referrals:'แนะนำเพื่อน',Wallet:'กระเป๋า',Market:'ตลาด',P2P:'P2P',
    'THE DAILY GRIND':'ขุดเหรียญทุกวัน','MAKE YOUR':'ให้สินทรัพย์ของคุณ','HOLDINGS':'สร้างผลตอบแทน','WORK.':'ให้คุณ',
    'Mine $ARNOLD every 24 hours. Stay active, stack rewards.':'ขุด $ARNOLD ทุก 24 ชั่วโมง เข้าร่วมอย่างสม่ำเสมอและสะสมรางวัล',
    'Mining is not active yet. Your rewards and wallet eligibility will be verified securely before the first cycle begins.':'ระบบขุดยังไม่เปิดใช้งาน ระบบจะตรวจสอบรางวัลและสิทธิ์ของกระเป๋าอย่างปลอดภัยก่อนเริ่มรอบแรก',
    'BASE REWARD':'รางวัลพื้นฐาน','Per completed 24-hour cycle':'ต่อรอบ 24 ชั่วโมงที่เสร็จสมบูรณ์','CYCLE':'รอบ','HOURS':'ชั่วโมง','MINUTES':'นาที','SECONDS':'วินาที','One manual cycle at a time':'เริ่มรอบด้วยตนเองได้ครั้งละหนึ่งรอบ',
    'MINING STATION':'สถานีขุด','MINING SESSION':'รอบการขุด','NOT ACTIVE':'ยังไม่เปิดใช้งาน','MINING WILL OPEN SOON':'ระบบขุดจะเปิดเร็ว ๆ นี้','NOT STARTED':'ยังไม่เริ่ม','BASE CYCLE REWARD':'รางวัลพื้นฐานต่อรอบ','Initial reward before holding bonuses':'รางวัลเริ่มต้นก่อนโบนัสจากยอดถือครอง','MINING COMING SOON':'ระบบขุดจะเปิดเร็ว ๆ นี้','Mining remains disabled until all security checks are completed.':'ระบบขุดจะยังปิดอยู่จนกว่าจะตรวจสอบความปลอดภัยครบถ้วน','Total supply: 1,000,000 $ARNOLD · Mining allocation: 500,000 $ARNOLD':'อุปทานทั้งหมด: 1,000,000 $ARNOLD · จัดสรรสำหรับการขุด: 500,000 $ARNOLD',
    'EARN MORE $ARNOLD':'รับ $ARNOLD เพิ่ม','DAILY':'ภารกิจ','TASKS.':'ประจำวัน','REWARD TASKS':'ภารกิจรับรางวัล','Complete activities to earn additional rewards.':'ทำกิจกรรมให้สำเร็จเพื่อรับรางวัลเพิ่มเติม','TASKS COMING SOON':'ภารกิจจะมาเร็ว ๆ นี้','Available tasks and their rewards will be published here.':'ภารกิจและรางวัลที่พร้อมใช้งานจะแสดงที่นี่',
    'GROW THE COMMUNITY':'ขยายชุมชน','INVITE.':'เชิญเพื่อน','EARN.':'รับรางวัล','5% LIFETIME REFERRAL REWARD':'รับรางวัลแนะนำเพื่อน 5% ตลอดชีพ','Earn 5% of eligible mining rewards generated by your direct referrals, subject to the referral reserve.':'รับ 5% จากรางวัลการขุดที่เข้าเกณฑ์ของผู้ที่คุณแนะนำโดยตรง ตามวงเงินสำรองสำหรับการแนะนำ','YOUR REFERRALS':'ผู้ที่คุณแนะนำ','PENDING REWARDS':'รางวัลที่รอดำเนินการ','Telegram account required':'ต้องมีบัญชี Telegram','REFERRAL DASHBOARD SOON':'แดชบอร์ดแนะนำเพื่อนเร็ว ๆ นี้','Your personal invite link and referral history will appear here after Telegram verification is connected.':'ลิงก์เชิญส่วนตัวและประวัติการแนะนำจะแสดงที่นี่หลังเชื่อมต่อการยืนยัน Telegram',
    'YOUR TON ACCOUNT':'บัญชี TON ของคุณ','YOUR':'กระเป๋า','WALLET.':'ของคุณ','TON WALLET':'กระเป๋า TON','Connect your TON wallet to verify $ARNOLD holdings and access eligible features.':'เชื่อมต่อกระเป๋า TON เพื่อตรวจสอบยอด $ARNOLD และเข้าถึงฟีเจอร์ที่มีสิทธิ์','WALLET CONNECT COMING SOON':'การเชื่อมต่อกระเป๋าจะมาเร็ว ๆ นี้','Minimum balance for withdrawals':'ยอดขั้นต่ำสำหรับการถอน','Minimum withdrawal':'ยอดถอนขั้นต่ำ','One-time verification':'ยืนยันเพียงครั้งเดียว','The verification payment and withdrawals are not enabled until on-chain transaction validation is implemented.':'การชำระเงินยืนยันและการถอนจะยังไม่เปิดจนกว่าจะติดตั้งระบบตรวจสอบธุรกรรมบนเชน',
    'OFFICIAL ARNOLD STORE':'ร้านค้า ARNOLD อย่างเป็นทางการ','THE':'ตลาด','MARKET.':'อย่างเป็นทางการ','BUY $ARNOLD DIRECTLY':'ซื้อ $ARNOLD โดยตรง','Official token listings, purchase amounts and prices will be displayed here.':'รายการโทเคนอย่างเป็นทางการ จำนวนซื้อ และราคาจะแสดงที่นี่','Official token · TON':'โทเคนทางการ · TON','NOT LISTED':'ยังไม่ลงรายการ','OFFICIAL MARKET COMING SOON':'ตลาดทางการจะมาเร็ว ๆ นี้','The administrator will publish token quantities and prices here. Purchases will open only after the TON sale contract is deployed and tested.':'ผู้ดูแลจะเผยแพร่จำนวนและราคาโทเคนที่นี่ การซื้อจะเปิดหลังติดตั้งและทดสอบสัญญาขายบน TON แล้ว',
    'PEER-TO-PEER TRADING':'การซื้อขายระหว่างผู้ใช้','COMING SOON':'เร็ว ๆ นี้','Trade $ARNOLD directly with other community members. User listings and peer-to-peer orders will arrive in the next phase.':'ซื้อขาย $ARNOLD กับสมาชิกชุมชนโดยตรง รายการประกาศและคำสั่ง P2P จะมาในระยะถัดไป','P2P TRADING IS NOT ACTIVE':'การซื้อขาย P2P ยังไม่เปิดใช้งาน','EARLY BUILD · LIVE FEATURES DISABLED':'เวอร์ชันเริ่มต้น · ปิดฟีเจอร์ไว้','Select language':'เลือกภาษา'
  }
}

export function detectLanguage(): LanguageCode {
  // Telegram and embedded browsers can deny localStorage access; language
  // detection must never prevent the entire app from mounting.
  try {
    const saved = window.localStorage?.getItem('arnold-language')
    if (languages.some((item) => item.code === saved)) return saved as LanguageCode
  } catch {
    // Continue with Telegram/browser language when storage is unavailable.
  }
  let telegramLang: string | undefined
  try {
    telegramLang = (window as unknown as { Telegram?: { WebApp?: { initDataUnsafe?: { user?: { language_code?: string } } } } }).Telegram?.WebApp?.initDataUnsafe?.user?.language_code
  } catch {
    // Ignore unavailable Telegram WebApp context.
  }
  const browserLang = telegramLang || (typeof navigator !== 'undefined' ? navigator.language : 'en') || 'en'
  if (browserLang.toLowerCase().startsWith('zh-tw') || browserLang.toLowerCase().startsWith('zh-hk') || browserLang.toLowerCase().startsWith('zh-hant')) return 'zh-TW'
  const match = languages.find((item) => browserLang.toLowerCase().startsWith(item.code.toLowerCase().split('-')[0]))
  return match?.code || 'en'
}

export function translate(language: LanguageCode, phrase: string): string {
  return translations[language]?.[phrase] || phrase
}
