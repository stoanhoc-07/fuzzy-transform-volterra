# Chương 6 · Toán tử và phương trình tích phân Volterra

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/06-volterra.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#lap-mo-hinh-volterra) | Cái gì tích lũy theo thời gian? | Từ cân bằng nhiệt tìm $g,k,\lambda$. | Cho công suất tăng tuyến tính, lập lại nguồn. |
| [2](#buoi-6-2) | Vì sao không cần tham số nhỏ? | Dùng miền tam giác để sinh $1/m!$. | Tính ba số hạng đầu cho $g=t^2,k=1,\lambda=2,a=0$. |
| [3](#vi-tich-phan) | Nếu lịch sử quyết định tốc độ thì sao? | Đổi thứ tự tích phân rồi chứng minh chiều ngược. | Khôi phục tốc độ khi $g=k=1,u_0=0$. |

<a id="lap-mo-hinh-volterra"></a>

## Lập mô hình Volterra từ một hiện tượng

Một cốc nước có nhiệt độ ban đầu $80^\circ\mathrm C$ trong phòng $20^\circ\mathrm C$. Sau năm phút, nhiệt độ của nước là bao nhiêu? Hai số đo ban đầu **chưa đủ**. Cần biết nhiệt lượng phải mất để cốc nguội đi một độ và quy luật trao đổi nhiệt với môi trường. Việc chọn các đại lượng, đặt giả thiết rồi lập phương trình mô tả quan hệ giữa chúng gọi là **mô hình hóa toán học**.

### Bắt đầu từ một khoảng thời gian ngắn

Đặt $t=0$ khi bắt đầu đo, thời gian tính bằng giây. Giả sử nước được khuấy đều, nhiệt độ phòng $T_a$ không đổi, bỏ qua bay hơi. Ta coi cốc và nước có chung nhiệt độ $T(t)$. Đại lượng cần tìm là độ chênh nhiệt

$
u(t)=T(t)-T_a,\qquad u_0=T(0)-T_a=60\ \mathrm K.
$

Độ chênh $1^\circ\mathrm C$ có cùng độ lớn với $1\ \mathrm K$. Chọn $u$ giúp mức cân bằng với phòng ứng với $u=0$.

| Đại lượng | Ý nghĩa trong mô hình | Đơn vị |
|---|---|---|
| $C>0$ | Nhiệt dung của cả cốc và nước, coi là hằng số | $\mathrm{J/K}$ |
| $H\ge0$ | Hệ số trao đổi nhiệt của cả hệ | $\mathrm{W/K}$ |
| $P(s)$ | Công suất cấp từ bên ngoài tại thời điểm $s$ | $\mathrm W=\mathrm{J/s}$ |
| $H u(s)$ | Công suất tỏa ra môi trường theo giả thiết tuyến tính | $\mathrm W$ |

**Giả thiết về trao đổi nhiệt.** Ta chọn công suất tỏa nhiệt tỉ lệ với chênh lệch nhiệt độ. Nếu $u>0$, cốc mất nhiệt. Nếu $u<0$, cùng công thức cho thấy cốc nhận nhiệt từ phòng. Hệ số $H$ phải được cho hoặc ước lượng từ số đo.

Trên đoạn ngắn $[s,s+\Delta s]$, nhiệt cấp vào xấp xỉ $P(s)\Delta s$, nhiệt tỏa ra xấp xỉ $Hu(s)\Delta s$. Cân bằng năng lượng cho

$
C\bigl[u(s+\Delta s)-u(s)\bigr]
\approx P(s)\Delta s-Hu(s)\Delta s .
$

Ở đây $s$ chỉ một thời điểm trong quá trình. Ta dùng $t$ cho thời điểm muốn dự đoán. Ví dụ muốn biết nhiệt độ ở giây 300, phải cộng các thay đổi trong suốt 300 giây ấy.

### Từ tổng các thay đổi đến tích phân

Chia $[0,t]$ thành $0=s_0<s_1<\cdots<s_N=t$, đặt $\Delta s_j=s_{j+1}-s_j$. Cộng các thay đổi nhiệt độ, các giá trị trung gian triệt tiêu,

$
\begin{aligned}
C\sum_{j=0}^{N-1}\bigl[u(s_{j+1})-u(s_j)\bigr]&=C[u(t)-u_0],\\
C[u(t)-u_0]&\approx\sum_{j=0}^{N-1}\bigl[P(s_j)-Hu(s_j)\bigr]\Delta s_j.
\end{aligned}
$

Trong mô hình liên tục, giả thiết cân bằng tức thời nghĩa là sai số mỗi đoạn có dạng $\varepsilon_j\Delta s_j$ với $\max_j|\varepsilon_j|\to0$ khi $\max_j\Delta s_j\to0$. Sai số tổng khi ấy không vượt $t\max_j|\varepsilon_j|$. Nếu $P,u$ liên tục, lấy giới hạn tổng Riemann cho
<a id="eq-heat-cup"></a>

$
\begin{aligned}
C[u(t)-u_0]&=\int_0^t P(s)\,\mathrm ds-H\int_0^t u(s)\,\mathrm ds,\\
u(t)&=\underbrace{u_0+\frac1C\int_0^t P(s)\,\mathrm ds}_{g(t)}
+\underbrace{\left(-\frac HC\right)}_{\lambda}
\int_0^t\underbrace{1}_{k(t,s)}u(s)\,\mathrm ds .
\end{aligned}
$

Đây là phương trình Volterra loại hai. **Vì sao cận trên là $t$?** Nhiệt trao đổi sau giây 300 không thể thay đổi nhiệt độ đã đo tại giây 300. **Vì sao lại có $u$ trong dấu tích phân?** Cốc nóng hơn thì tỏa nhiệt nhanh hơn, nên muốn tính tổng nhiệt mất phải biết nhiệt độ của cốc trong quá trình nguội.

**Kiểm tra đơn vị.** $H/C$ có đơn vị $\mathrm s^{-1}$. Tích phân $\int_0^t u(s)\,\mathrm ds$ có đơn vị $\mathrm{K\,s}$, vì thế tích của hai thừa số có đơn vị $\mathrm K$, giống $u(t)$ và $g(t)$. Tại $t=0$ hai tích phân đều bằng 0, nên $u(0)=u_0$.

<a id="prp-heat-model"></a>

**Mệnh đề 6.1 · Tương đương giữa cân bằng tích phân và phương trình vi phân**

Cho $P\in C([0,b])$, $C>0$, $H\ge0$ không đổi. Một hàm $u\in C([0,b])$ thỏa [Cân bằng nhiệt](#eq-heat-cup) khi và chỉ khi $u\in C^1([0,b])$ và

$
Cu'(t)=P(t)-Hu(t),\qquad u(0)=u_0 .
$

Với $\alpha=H/C$, nghiệm là

$
u(t)=u_0 e^{-\alpha t}+\frac1C\int_0^t e^{-\alpha(t-s)}P(s)\,\mathrm ds .
$

**Chứng minh.**

Vế phải của [Cân bằng nhiệt](#eq-heat-cup) khả vi liên tục theo định lý cơ bản của giải tích. Lấy đạo hàm và thế $t=0$ cho phương trình vi phân cùng điều kiện đầu. Đảo lại, tích phân $Cu'=P-Hu$ từ 0 tới $t$ cho đúng [Cân bằng nhiệt](#eq-heat-cup). Nhân phương trình vi phân với $e^{\alpha t}/C$,

$
\begin{aligned}
(e^{\alpha t}u(t))'&=e^{\alpha t}P(t)/C,\\
e^{\alpha t}u(t)-u_0&=\frac1C\int_0^t e^{\alpha s}P(s)\,\mathrm ds .
\end{aligned}
$

Nhân hai vế với $e^{-\alpha t}$ thu được công thức. Đạo hàm ngược công thức vừa tìm cho thấy nó thỏa phương trình và điều kiện đầu.

$\square$

Ở công thức nghiệm, hàm dưới dấu tích phân là $P(s)$ đã biết. Ở phương trình ban đầu, hàm dưới dấu tích phân là $u(s)$ cần tìm. Phân biệt hai biểu thức này giúp xác định đúng hạt nhân khi đưa bài toán vào thuật toán.

<a id="exm-cup-data"></a>

**Ví dụ 6.1 · Tính nhiệt độ sau năm phút**

Giả sử $C=600\ \mathrm{J/K}$, $H=2\ \mathrm{W/K}$ và $P=0$. Đây là số liệu minh họa. Khi ấy $\alpha=1/300\ \mathrm s^{-1}$ và

$
\begin{aligned}
u(t)&=60-\frac1{300}\int_0^t u(s)\,\mathrm ds=60e^{-t/300},\\
T(300)&=20+60e^{-1}\approx42{,}07^\circ\mathrm C.
\end{aligned}
$

Thế ngược vào phương trình để kiểm tra,

$
\frac1{300}\int_0^{300}60e^{-s/300}\,\mathrm ds
=60(1-e^{-1})\approx37{,}93\ \mathrm K .
$

Như vậy $80-37{,}93\approx42{,}07$. Nếu thay mọi $u(s)$ bởi $u(0)=60$, ta dự báo $T(300)=20^\circ\mathrm C$. Sai lệch do đã coi công suất mất nhiệt luôn giữ ở mức ban đầu.

<a id="mo-phong-nhiet"></a>

### Thí nghiệm số với cốc nước

Giữ $C=600\ \mathrm{J/K}$, $T_a=20^\circ\mathrm C$, $T(0)=80^\circ\mathrm C$ và công suất $P$ không đổi. Thay đổi thời điểm quan sát để đọc ba số hạng trong cân bằng. Thử $H=0$, sau đó đặt lại và tăng $H$ lên 4. Cuối cùng tăng số đoạn chia $N$ trong khi giữ nguyên $H,P$. Hai thao tác đầu thay đổi hệ vật lý, thao tác cuối thay đổi độ chính xác của phép tính.

**Dự đoán.** Đặt hệ số truyền nhiệt bằng 0 và giữ công suất dương. Nhiệt độ tăng theo quy luật nào?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Tích phân công suất rồi chia cho nhiệt dung và kiểm tra đơn vị.

Đường liền dùng nghiệm giải tích. Đường đứt dùng phép biến đổi F và hệ tam giác của P24, với thời gian tính từ 0 tới 600 giây. Xem [phép tính từng hàng](#nhiet-p24) để tự tính lại. Khi $P=0$, nghiệm liên tục và nghiệm số cùng đi qua nhiệt độ đầu. Khi $P>0$, hãy quan sát độ lệch ngay tại $t=0$.

### Hiệu chỉnh hệ số bằng số đo

Nếu $P=0$, $T_a$ đã biết và đo được $T(t_1)$ với $0<T(t_1)-T_a<T(0)-T_a$, ta có

$
\frac{T(t_1)-T_a}{T(0)-T_a}=e^{-\alpha t_1}
\quad\Longrightarrow\quad
\alpha=\frac1{t_1}\log\frac{T(0)-T_a}{T(t_1)-T_a}.
$

Ví dụ nếu $T(300)=50^\circ\mathrm C$ thì $\alpha=\log(2)/300$. Dự báo độc lập ở giây 600 là $20+60(1/2)^2=35^\circ\mathrm C$. So dự báo này với một phép đo **khác** phép đo đã dùng để chọn $\alpha$. Chỉ quan sát quá trình nguội tự do xác định được tỉ số $H/C$. Hai cặp $(H,C)$ và $(2H,2C)$ cho cùng đường nhiệt độ.

<a id="tu-pde-den-volterra"></a>

### Liên hệ với phương trình đạo hàm riêng

Le Dret và Lucquin xây dựng phương trình nhiệt từ cân bằng năng lượng và định luật Fourier [[ledret2016](../references.md#ref-ledret2016), ch. 1, §1.7, pp. 27-30]. Sau đây là phép rút gọn của giáo trình để làm rõ giả thiết nhiệt độ đồng nhất trong ví dụ cốc nước.

Xét thanh đồng chất dài $L$, tiết diện $A$, khối lượng riêng $\rho$, nhiệt dung riêng $c$ và hệ số dẫn nhiệt $\kappa$. Đặt $\theta(x,t)$ là nhiệt độ tương đối so với môi trường. Với nguồn thể tích $q(x,t)$, giả sử nghiệm đủ trơn để tích phân theo $x$ và đạo hàm theo $t$,

$
\rho c\,\theta_t=\kappa\theta_{xx}+q,\qquad
\overline\theta(t)=\frac1L\int_0^L\theta(x,t)\,\mathrm dx.
$

Tích phân theo chiều dài và nhân với tiết diện cho

$
\begin{aligned}
\rho cAL\,\overline\theta'(t)
&=\kappa A[\theta_x(L,t)-\theta_x(0,t)]+A\int_0^L q(x,t)\,\mathrm dx\\
&=P(t)-\Phi_{\rm ra}(t),
\end{aligned}
$

với $\Phi_{\rm ra}=\kappa A[\theta_x(0,t)-\theta_x(L,t)]$ là công suất thuần đi ra hai đầu. Giả sử mặt bên cách nhiệt và hai đầu trao đổi nhiệt theo $\Phi_{\rm ra}=H_0\theta(0,t)+H_L\theta(L,t)$. Nếu nhiệt độ bên trong gần đồng nhất, thay hai nhiệt độ đầu mút bằng $\overline\theta(t)$ cho

$
\Phi_{\rm ra}(t)\approx(H_0+H_L)\overline\theta(t).
$

Đặt $C=\rho cAL$, $H=H_0+H_L$, $u=\overline\theta$. Tích phân theo thời gian cho mô hình [Cân bằng nhiệt](#eq-heat-cup). Bước thay nhiệt độ biên bằng nhiệt độ trung bình là **xấp xỉ mô hình**. Nếu chênh lệch theo vị trí lớn, tăng số điểm chia thời gian không sửa được giả thiết đó.

<a id="mo-hinh-doi-moi"></a>

## Khi đóng góp phụ thuộc vào tuổi của từng nhóm

Trong ví dụ nhiệt, $k(t,s)=1$. Để thấy tại sao có thể cần cả hai biến, xét một xưởng lắp thiết bị. Mỗi tháng xưởng vừa lắp thiết bị mới cho đơn hàng bên ngoài, vừa thay một phần thiết bị cũ bị hỏng. Đây là biến thể tự xây dựng từ mô hình đổi mới (*renewal equation*) của Brunner, Example 9.2.1, (9.2.1) [[brunner2017](../references.md#ref-brunner2017), pp. 307-308].

- $u(t)$ là **tốc độ lắp đặt trung bình**, gồm cả lắp mới và thay thế, đo bằng thiết bị/tháng. Tổng số lắp từ 0 tới $t$ bằng $\int_0^t u(s)\,\mathrm ds$.
- $g(t)$ là tốc độ lắp do đơn hàng bên ngoài và các yêu cầu đã biết từ trước mốc 0. Với ví dụ số, ban đầu chưa có thiết bị nào và $g(t)=4$.
- $p\in[0,1]$ là tỉ lệ thiết bị hỏng được thay ngay, mỗi lần thay lắp đúng một thiết bị mới. Thiết bị thay thế có cùng quy luật tuổi thọ.
- $f(r)\ge0$ là mật độ tuổi thọ, $\int_0^\infty f(r)\,\mathrm dr=1$. Với tuổi $r\ge0$, xác suất hỏng trong khoảng tuổi $[r,r+\Delta t]$ xấp xỉ $f(r)\Delta t$ khi $f$ liên tục.

### Dựng hạt nhân bằng cách theo dõi một nhóm

Trong khoảng ngắn $[s,s+\Delta s]$ có xấp xỉ $u(s)\Delta s$ thiết bị được lắp. Tới thời điểm $t$, tuổi của nhóm xấp xỉ $t-s$. Số lần thay do nhóm ấy trong $[t,t+\Delta t]$ xấp xỉ

$
\underbrace{u(s)\Delta s}_{\text{số thiết bị lắp}}
\ \underbrace{f(t-s)\Delta t}_{\text{xác suất hỏng trong khoảng xét}}
\ \underbrace{p}_{\text{tỉ lệ thay}} .
$

Ta tính từ toàn bộ nhóm ban đầu nên dùng mật độ tuổi thọ vô điều kiện. Chia cho $\Delta t$ để chuyển sang tốc độ, cộng theo các nhóm đã lắp, rồi cho độ dài các khoảng tiến về 0,
<a id="eq-renewal-workshop"></a>

$
\begin{aligned}
u(t)-g(t)&=\lim_{\max\Delta s_j\to0}
\sum_j p f(t-s_j)u(s_j)\Delta s_j\\
&=p\int_0^t f(t-s)u(s)\,\mathrm ds .
\end{aligned}
$

Ở đây $\lambda=p$, $k(t,s)=f(t-s)$. Nếu tuổi thọ còn phụ thuộc vào lô sản xuất tại $s$, ta có thể thay $f(r)$ bằng mật độ $f_s(r)$ và dùng $k(t,s)=f_s(t-s)$. Khi ấy hai nhóm có cùng tuổi ở hai thời điểm khác nhau có thể cho các mức đóng góp khác nhau.

<a id="exm-renewal-rate"></a>

**Ví dụ 6.2 · Tính tốc độ lắp đặt với tuổi thọ mũ**

Chọn $f(r)=\mu e^{-\mu r}$, $r\ge0$, $\mu>0$, và $g(t)=g_0$ hằng. Đặt

$
v(t)=\int_0^t\mu e^{-\mu(t-s)}u(s)\,\mathrm ds
=\mu e^{-\mu t}\int_0^t e^{\mu s}u(s)\,\mathrm ds.
$

Dùng quy tắc tích và $u=g_0+pv$,

$
v'=\mu u-\mu v=\mu g_0-\mu(1-p)v,\qquad v(0)=0.
$

Nhân với $e^{\mu(1-p)t}$ rồi tích phân cho

$
u(t)=
\begin{cases}
g_0+\dfrac{p g_0}{1-p}\left(1-e^{-\mu(1-p)t}\right),&0\le p<1,\\
g_0(1+\mu t),&p=1.
\end{cases}
$

Với $g_0=4$, $p=0{,}6$, $\mu=0{,}5$ mỗi tháng, $u(5)=4+6(1-e^{-1})\approx7{,}79$ thiết bị/tháng. Trong đó $4$ đến từ đơn hàng bên ngoài và khoảng $3{,}79$ đến từ thay thế.

<a id="mo-phong-doi-moi"></a>

### Quan sát phần đóng góp của quá khứ

Giữ thời điểm $t$ cố định và nhìn dọc trục $s$. Độ cao đường cong là $p f(t-s)u(s)$. **Diện tích tô màu** từ 0 tới $t$ là tốc độ thay thế tại $t$. Thử đặt $p=0$, rồi $p=1$. Khi $t$ thay đổi, cả miền tích phân lẫn trọng số của từng thời điểm cũ đều thay đổi.

**Dự đoán.** Khi tỉ lệ thay bằng 0, diện tích biểu diễn phần đóng góp mới còn bao nhiêu?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Chỉ ra thừa số biến mất trong hạt nhân.

<a id="chon-mo-hinh"></a>

## Cách chọn phương trình cho một bài toán mới

| Câu hỏi trước khi viết công thức | Cốc nước | Xưởng thiết bị |
|---|---|---|
| Cần dự báo đại lượng nào? | Độ chênh nhiệt $u(t)$ | Tốc độ lắp $u(t)$ |
| Phần nào tính được khi chưa biết lịch sử $u$? | $u_0+C^{-1}\int_0^tP(s)\,\mathrm ds$ | Đơn hàng ngoài $g(t)$ |
| Một khoảng quá khứ $\mathrm ds$ đóng góp bao nhiêu? | $-(H/C)u(s)\,\mathrm ds$ | $pf(t-s)u(s)\,\mathrm ds$ |
| Vì sao lấy $s\le t$? | Chỉ cộng nhiệt đã trao đổi | Chỉ thiết bị đã lắp mới có thể hỏng |
| Thử bỏ tác động của quá khứ | $H=0$ cho $u=g$ | $p=0$ cho $u=g$ |

Viết phần đóng góp dưới dạng $K(t,s)u(s)\,\mathrm ds$ khi giả thiết tuyến tính phù hợp. Cách tách $K=\lambda k$ không duy nhất. Chẳng hạn với cốc nước, cả $(\lambda,k)=(-H/C,1)$ và $(1,-H/C)$ cho cùng phương trình. Cần giữ nhất quán một cách tách khi lập ma trận.

**Nhận dạng dạng bài toán.** Nếu đo được $y(t)=\int_0^t k(t,s)u(s)\,\mathrm ds$ và muốn tìm tín hiệu $u$, ta gặp phương trình loại một. Nếu chính $u(t)$ bằng phần đã biết cộng tích phân lịch sử của $u$, đó là loại hai. Nếu lượng đóng góp tỉ lệ với $u(s)^2$, phương trình vẫn là Volterra nhưng phi tuyến. Hệ ma trận tuyến tính của P24 không áp dụng trực tiếp cho trường hợp này.

**Mốc bắt đầu.** Nếu chọn $a>0$ khi hệ đã hoạt động từ 0 thì tách

$
u(t)=\underbrace{g(t)+\lambda\int_0^a k(t,s)u(s)\,\mathrm ds}_{g_a(t)}
+\lambda\int_a^t k(t,s)u(s)\,\mathrm ds.
$

Phần trước $a$ chỉ được gộp vào nguồn đã biết nếu biết lịch sử hoặc có thông tin tương đương để tính nó. Với hạt nhân tổng quát, một mình số $u(a)$ có thể chưa đủ.

**Vai trò của phép biến đổi F.** Trước hết chọn $u,g,k,\lambda$ từ bài toán. Sau đó mới chọn họ hàm cơ sở để xấp xỉ $g,k$ và tính nghiệm. Trong P24, $u$ có thể là hàm thực, kể cả có giá trị âm. Các hàm thuộc của phân hoạch mờ cung cấp trọng số. Khi dữ liệu cho bằng bảng, cần phân biệt điểm đo và điểm chia như trong §4.6 của *Insight into Fuzzy Modeling* [[novak2016insight](../references.md#ref-novak2016insight), pp. 94-95] và kiểm tra [Định nghĩa 4.9](04-f-transform-1d.md#def-discrete-p06).

## Từ dao động điều hòa tới lịch sử tích phân

<a id="exm-oscillator"></a>

**Ví dụ 6.3 · Từ phương trình vi phân sang phương trình tích phân**

Với $Ju(t)=\int_0^t(t-s)u(s)\,\mathrm ds$, ta có $(Ju)'(t)=\int_0^tu$, $(Ju)''=u$. Vì thế $u+Ju=1$ dẫn tới $u''+u=0$, $u(0)=1$, $u'(0)=0$. Ngược lại, với nghiệm bài toán vi phân, $(u+Ju)''=0$ và dữ liệu đầu cho $u+Ju=1$. Ta nhận được $u=\cos t$. Nếu không thể khử tích phân bằng đạo hàm thì sao?

Tại thời điểm $t$, chỉ quá khứ $s\le t$ ảnh hưởng tới nghiệm. Điều này đem lại hai lợi ích khác nhau. Trong giải tích, lặp tích phân sinh ra mẫu số giai thừa. Trong đại số, nó cho phép giải hệ từ hàng đầu xuống hàng cuối.

## Hình học của bài toán

<a id="def-volterra"></a>

**Định nghĩa 6.1 · Toán tử Volterra, phương trình loại một và loại hai**

Phương trình loại một có dạng $V_k u=g$, loại hai có dạng $u=g+\lambda V_k u$. Với Volterra,

$
\Delta=\{(t,s):a\le s\le t\le b\},\qquad
V_k f(t)=\int_a^t k(t,s)f(s)\,\mathrm d s.
$

Khi $k=1$ viết $V$. Với Fredholm, hai cận $a,b$ cố định. Với phương trình loại hai, ta có ngay $u(a)=g(a)$ nếu phương trình đúng từng điểm. Đây là phép kiểm tra đầu tiên cho mọi nghiệm số.

<a id="prp-volterra-compact"></a>

**Mệnh đề 6.2 · Tính liên tục và compact**

Cho $k\in C(\Delta)$. Đặt $M=\max_\Delta |k|$, $\ell=b-a$. Khi đó $V_k:C(I)\to C(I)$ là toán tử tuyến tính compact và $\|V_k\|\le M\ell$.

**Chứng minh.**

Tính tuyến tính suy ra từ $V_k(\alpha f+\beta g)=\alpha V_kf+\beta V_kg$. Với $a\le t<t'\le b$,

$
\begin{aligned}
|V_k f(t)|&\le\int_a^t M\|f\|_\infty\,\mathrm ds\le M\ell\|f\|_\infty,\\
V_k f(t')-V_k f(t)&=\int_a^t [k(t',s)-k(t,s)]f(s)\,\mathrm ds\\
&\quad+\int_t^{t'} k(t',s)f(s)\,\mathrm ds.
\end{aligned}
$

Ký hiệu $\omega_k$ là môđun liên tục trên $\Delta$ theo khoảng cách max. Khi đó

$
|V_k f(t')-V_k f(t)|\le\|f\|_\infty\bigl[\ell\omega_k(t'-t)+M(t'-t)\bigr].
$

Vì $\Delta$ compact, $\omega_k(\delta)\to0$ khi $\delta\downarrow0$. Suy ra $V_k f$ liên tục. Trên quả cầu đơn vị, vế phải bị chặn bởi cùng một hàm của $t'-t$. Ảnh của quả cầu bị chặn đều và đồng liên tục nên có bao đóng compact theo [Mệnh đề 2.6](02-functional-analysis.md#prp-ascoli).

$\square$

<a id="exm-volterra-norm"></a>

**Ví dụ 6.4 · Khi nào đạt cận?**

Trên $[0,1]$ với $k=t-s$, ta có $M=1$. Tuy nhiên $k\ge0$ trên miền tích phân nên [Mệnh đề 2.7](02-functional-analysis.md#prp-norm-one) cho $\|V_k\|=\max_t\int_0^t(t-s)\,\mathrm ds=1/2$. Thay toàn bộ $k$ bằng $M$ đã làm mất hệ số $1/2$.

**Hai miền khác nhau.** Với $k$ chỉ biết trên $\Delta$, công thức $k_e(t,s)=k(t,\min(t,s))$ cho mở rộng liên tục với cùng chuẩn. Ví dụ $t-s$ trên $\Delta$ được mở rộng thành $\max(t-s,0)$, mất khả vi ngang đường chéo. Mở rộng bằng chính $t-s$ trên hình vuông lại trơn. Cả hai cho cùng $V_k$ nhưng có thể cho $K$ khác nhau vì giá của cặp nón cắt đường chéo. Các định lý bậc hai sau đây yêu cầu độ trơn của **bản mở rộng thực sự dùng**.

![H6.1 · Lát đứng tại thời điểm t có chiều dài t. Miền lịch sử tích lũy đến thời điểm đó có diện tích t²/2.](../assets/figs/ch06_fig01_domain_triangle.svg)

<details>
<summary>Thử trên hình H6.1 · Dịch lát cắt theo thời điểm</summary>
<p><strong>Dự đoán.</strong> Dịch thời điểm về đầu đoạn thì lát cắt còn dài bao nhiêu?</p>
*Hình động có trong bản Quarto.*
<p><strong>Giải thích.</strong> Viết hai cận tích phân tương ứng với vị trí vừa chọn.</p>
</details>

<a id="buoi-6-2"></a>

## Từ một lần tích phân tới lũy thừa

<a id="def-picard"></a>

**Định nghĩa 6.2 · Lặp Picard**

Cho $u_0=g$. Đặt $u_{m+1}=g+\lambda V_ku_m$. Bằng quy nạp từ $u_0$, tính tuyến tính cho $u_m=\sum_{j=0}^m\lambda^j V_k^j g$ với $V_k^0=\mathrm{Id}$. Chỉ số $m$ đếm lần lặp, độc lập số nút lưới.

<a id="exm-picard-cos"></a>

**Ví dụ 6.5 · Tích phân lặp và giai thừa**

Quy nạp bằng tích phân đơn thức cho $V^m1=(t-a)^m/m!$. Riêng với $J$ ở phần mở đầu, $Jt^r=t^{r+2}/((r+1)(r+2))$ do tách $t-s$. Vậy $J^m1=t^{2m}/(2m)!$. Lặp $u_{m+1}=1-Ju_m$ từ $u_0=1$ cho đúng các tổng riêng của $\cos t$.

<a id="lem-simplex"></a>

**Bổ đề 6.1 · Độ lớn của lịch sử sau nhiều lần tích phân**

Miền $a\le s_m\le\cdots\le s_1\le t$ có thể tích $(t-a)^m/m!$.

**Chứng minh.**

Đặt $D_0(t)=1$ và $D_m(t)$ là thể tích cần tính. Cắt miền tại $s_1=x$ cho $D_m(t)=\int_a^t D_{m-1}(x)\,\mathrm dx$. Theo giả thiết quy nạp,

$
D_m(t)=\frac1{(m-1)!}\int_a^t (x-a)^{m-1}\,\mathrm dx
=\frac{(t-a)^m}{m!}.
$

$\square$

![H6.2 · Sáu tổng riêng của P1 và sai số trên lưới. Đường chuẩn giai thừa bao lấy sai số.](../assets/figs/ch06_fig02_picard.svg)

## Nghiệm cho mọi tham số thực

<a id="thm-volterra"></a>

**Định lý 6.1 · Nghịch đảo Volterra**

Cho $g\in C(I)$ và $k\in C(\Delta)$. Với mỗi $\lambda\in\mathbb R$, phương trình $u=g+\lambda V_k u$ có đúng một nghiệm $u\in C(I)$. Hơn nữa

$
u=\sum_{m=0}^\infty\lambda^m V_k^m g,\qquad
\|(\mathrm{Id}-\lambda V_k)^{-1}\|\le e^{|\lambda|M\ell}.
$

**Chứng minh.**

**Ước lượng lũy thừa.** Đặt $T=\lambda V_k$, $z=|\lambda|M\ell$. Với $m=0$ có $T^0f=f$. Nếu $|T^m f(s)|\le \|f\|_\infty (|\lambda|M)^m(s-a)^m/m!$ thì

$
\begin{aligned}
|T^{m+1}f(t)|&\le |\lambda|M\int_a^t |T^m f(s)|\,\mathrm ds\\
&\le\frac{\|f\|_\infty(|\lambda|M)^{m+1}}{m!}\int_a^t(s-a)^m\,\mathrm ds\\
&=\|f\|_\infty\frac{(|\lambda|M)^{m+1}(t-a)^{m+1}}{(m+1)!}.
\end{aligned}
$

Đây là hệ số thể tích trong [Bổ đề 6.1](#lem-simplex). Lấy supremum theo $t$ và $\|f\|_\infty\le1$ cho $\|T^m\|\le z^m/m!$.

**Xây dựng nghịch đảo.** Đặt $S_N=\sum_{m=0}^N T^m$. Theo [Định lý 2.1](02-functional-analysis.md#thm-neumann) và tính đầy đủ của không gian toán tử,

$
\begin{aligned}
\sum_{m\ge0}\|T^m\|&\le \sum_{m\ge0}z^m/m!=e^z,\qquad S_N\longrightarrow S,\\
(\mathrm{Id}-T)S_N&=S_N(\mathrm{Id}-T)=\sum_{m=0}^N(T^m-T^{m+1})=\mathrm{Id}-T^{N+1},\\
\|T^{N+1}\|&\le z^{N+1}/(N+1)!\longrightarrow0.
\end{aligned}
$

Qua giới hạn theo chuẩn toán tử được $(\mathrm{Id}-T)S=S(\mathrm{Id}-T)=\mathrm{Id}$. Do đó $u=Sg$ là nghiệm, $\|S\|\le e^z$ và mọi nghiệm $v$ đều thỏa $v=S(\mathrm{Id}-T)v=Sg=u$.

$\square$

Đối chiếu Theorem 1.2.3 [[brunner2017](../references.md#ref-brunner2017), pp. 5-6], nơi nghiệm được biểu diễn qua hạt nhân giải. Ở đây ta dùng trực tiếp chuỗi toán tử.

<a id="exm-picard-exp"></a>

**Ví dụ 6.6 · Lặp Picard khi tham số lớn**

Với $a=0$, $g=k=1$, khởi đầu $u_0=1$ và lặp Picard $u_{m+1}=1+\lambda Vu_m$. Hai bước đầu cho $1+\lambda t$, rồi $1+\lambda t+\lambda^2t^2/2$. Tích phân từng đơn thức chứng minh $u_m=\sum_{j=0}^m(\lambda t)^j/j!$, hội tụ về $e^{\lambda t}$. Với $\lambda=2$ trên $[0,1]$ chuẩn của $\lambda V$ bằng 2 mà chuỗi vẫn hội tụ.

<a id="cor-picard-tail"></a>

**Hệ quả 6.1 · Dừng lặp theo sai số yêu cầu**

Với $z=|\lambda|M\ell$, sai số của lần lặp Picard thứ $m$ thỏa

$
\|u-u_m\|_\infty\le\|g\|_\infty\sum_{j=m+1}^\infty z^j/j!
\le\|g\|_\infty e^z z^{m+1}/(m+1)!.
$

**Chứng minh.**

Theo [Định lý 6.1](#thm-volterra), $u-u_m=\sum_{j=m+1}^\infty T^jg$. Dùng bất đẳng thức tam giác và $(m+1+r)!\ge(m+1)!\,r!$,

$
\begin{aligned}
\|u-u_m\|_\infty&\le\|g\|_\infty\sum_{r=0}^\infty\frac{z^{m+1+r}}{(m+1+r)!}\\
&\le\|g\|_\infty\frac{z^{m+1}}{(m+1)!}\sum_{r=0}^\infty\frac{z^r}{r!}.
\end{aligned}
$

Với $z=\|g\|_\infty=1$, $m=6$ cho cận $e/5040<0{,}00054$.

$\square$

**Thử trên hình.** Đặt $t=1$ và $\lambda=2$. So các bước $m=1,3,6$. Cận co hình học không dùng được ở đây, còn cận giai thừa vẫn giảm khi $m$ đủ lớn.

**Dự đoán.** Khi $\lambda=0$, tăng số lần lặp có đổi nghiệm không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Thay trực tiếp vào công thức lặp Picard.

Với $k=1$, $\lambda>0$, lấy $g=1$ cho nghiệm $e^{\lambda(t-a)}$. Tỉ số chuẩn bằng $e^{\lambda\ell}$, chạm cận trong [Định lý 6.1](#thm-volterra). Trên $[0,1]$, toán tử Fredholm $Ff=\int_0^1f$ giữ hằng 1 nên $\mathrm{Id}-F$ có nhân khác 0. Ở dạng hình thang, ma trận Volterra tam giác có trị riêng là đường chéo, còn ma trận Fredholm hạng một có tổng hàng bằng 1, giữ vectơ hằng và triệt tiêu siêu phẳng trực giao với trọng số.

![H6.3 · Chuẩn nghịch đảo của ma trận hình thang với 400 nút và nhân hằng. Đường mũ là chuẩn so sánh của bài toán liên tục.](../assets/figs/ch06_fig03_resolvent_norm.svg)

![H6.4 · Phổ rời rạc của hai toán tử hạt nhân hằng khác nhau ở trị riêng 1.](../assets/figs/ch06_fig04_spectrum.svg)

<a id="p4-chuoi"></a>

### P4 và chuỗi nghiệm

Với $V$ của [Mệnh đề 2.9](02-functional-analysis.md#prp-v-powers) và $g(t)=t=V\mathbf1(t)$, thay vào [Định lý 6.1](#thm-volterra) được

$
u(t)=\sum_{j=0}^\infty V^jg(t)
=\sum_{j=0}^\infty\frac{t^{j+1}}{(j+1)!}=e^t-1.
$

Chuỗi hội tụ đều trên $[0,1]$ do $|t^{j+1}|/(j+1)!\le1/(j+1)!$. Nếu chỉ giữ đến $j=m$, đuôi đạt cực đại tại $1$ vì mọi số hạng đều không âm và tăng theo $t$. Sai số bằng $\sum_{j=m+2}^\infty 1/j!\le e/(m+2)!$. Lần này tham số xấp xỉ là số lần tích phân, khác với số đoạn dùng để dựng ma trận.

## Ổn định của bài toán liên tục

<a id="lem-gronwall"></a>

**Bổ đề 6.2 · Bất đẳng thức Grönwall**

Cho $z\ge0$ liên tục và $z(t)\le A+B\int_a^t z(s)\,\mathrm ds$ với $A,B\ge0$. Khi đó $z(t)\le Ae^{B(t-a)}$.

**Chứng minh.**

Đặt $y(t)=A+B\int_a^t z(s)\,\mathrm ds$. Khi đó $z\le y$, $y'=Bz\le By$ và $y(a)=A$. Suy ra

$
\begin{aligned}
\frac{\mathrm d}{\mathrm dt}\bigl(e^{-B(t-a)}y(t)\bigr)&=e^{-B(t-a)}(y'(t)-By(t))\le0,\\
e^{-B(t-a)}y(t)-A&=\int_a^t e^{-B(s-a)}(y'(s)-By(s))\,\mathrm ds\le0.
\end{aligned}
$

Nhân hai vế với $e^{B(t-a)}>0$ cho $z(t)\le y(t)\le Ae^{B(t-a)}$.

$\square$

<a id="prp-data-stability"></a>

**Mệnh đề 6.3 · Thay đổi đồng thời nguồn và hạt nhân**

Giữ $\lambda$ cố định. Cho $u,\widehat u$ là nghiệm ứng với $(g,k)$ và $(\widehat g,\widehat k)$. Khi đó sai số thỏa cận sau.

$
\|u-\widehat u\|_\infty\le e^{|\lambda|M\ell}
\big(\|g-\widehat g\|_\infty+
|\lambda|\ell\|k-\widehat k\|_\infty\|\widehat u\|_\infty\big).
$

Có thể dùng [Định lý 6.1](#thm-volterra) chặn tiếp $\|\widehat u\|_\infty$ theo dữ liệu có nhiễu.

**Chứng minh.**

Đặt $w=u-\widehat u$, $\delta g=g-\widehat g$, $\delta k=k-\widehat k$. Trừ hai phương trình rồi thêm bớt $\lambda V_k\widehat u$,

$
\begin{aligned}
w&=\delta g+\lambda V_k w+\lambda V_{\delta k}\widehat u,\\
w&=(\mathrm{Id}-\lambda V_k)^{-1}(\delta g+\lambda V_{\delta k}\widehat u),\\
\|w\|_\infty&\le e^{|\lambda|M\ell}\left(\|\delta g\|_\infty+|\lambda|\|V_{\delta k}\|\|\widehat u\|_\infty\right).
\end{aligned}
$

Áp dụng [Định lý 6.1](#thm-volterra) cho nghịch đảo ở dòng cuối và [Mệnh đề 6.2](#prp-volterra-compact) cho $\|V_{\delta k}\|\le\ell\|\delta k\|_\infty$.

$\square$

## Nghiệm có bao nhiêu đạo hàm?

<a id="prp-leibniz"></a>

**Mệnh đề 6.4 · Quy tắc Leibniz và độ trơn nghiệm**

Nếu $k,g$ thuộc $C^2$ trên hình vuông và đoạn tương ứng, công thức Leibniz cho

$
u'(t)=g'(t)+\lambda k(t,t)u(t)+
\lambda\int_a^t k_t(t,s)u(s)\,\mathrm d s.
$

Khi đó $u\in C^2(I)$.

**Chứng minh.**

Đặt $v=V_k u$, $w(x,s)=k(x,s)u(s)$. Với $\delta\ne0$ và $t+\delta\in I$, viết

$
\begin{aligned}
\frac{v(t+\delta)-v(t)}\delta&=\int_a^t\frac{k(t+\delta,s)-k(t,s)}\delta u(s)\,\mathrm ds\\
&\quad+\frac1\delta\int_t^{t+\delta} w(t+\delta,s)\,\mathrm ds=:P_\delta+Q_\delta.
\end{aligned}
$

Áp dụng [Định lý 1.3](01-real-analysis.md#thm-lagrange) theo biến thứ nhất và đổi $s=t+\delta x$ trong tích phân thứ hai. Với môđun liên tục theo khoảng cách max,

$
\begin{aligned}
\left|P_\delta-\int_a^t k_t(t,s)u(s)\,\mathrm ds\right|&\le\ell\|u\|_\infty\omega_{k_t}(|\delta|),\\
|Q_\delta-w(t,t)|&\le\int_0^1 |w(t+\delta,t+\delta x)-w(t,t)|\,\mathrm dx\\
&\le\omega_w(|\delta|).
\end{aligned}
$

Cả hai cận tiến về 0. Thay $v'$ vào $u'=g'+\lambda v'$ cho công thức đã nêu và $u\in C^1(I)$. Lặp phép tính với $k_t$,

$
\begin{aligned}
\frac{\mathrm d}{\mathrm dt}[k(t,t)u(t)]&=(k_t+k_s)(t,t)u(t)+k(t,t)u'(t),\\
(V_{k_t}u)'(t)&=k_t(t,t)u(t)+(V_{k_{tt}}u)(t),\\
u''(t)&=g''(t)+\lambda\bigl[(2k_t+k_s)(t,t)u(t)\\
&\qquad+k(t,t)u'(t)+(V_{k_{tt}}u)(t)\bigr].
\end{aligned}
$

Vế phải liên tục trên $I$ với đạo hàm một phía tại biên.

$\square$

<a id="prp-l2-volterra"></a>

**Mệnh đề 6.5 · Trường hợp dữ liệu bình phương khả tích**

Nếu $g\in L^2(I)$, $k\in L^2(\Delta)$ và $\lambda\in\mathbb R$ thì $V_k:L^2(I)\to L^2(I)$ bị chặn, $\|V_k\|\le\|k\|_{L^2(\Delta)}$ và $u=g+\lambda V_k u$ có đúng một nghiệm trong $L^2(I)$ theo nghĩa hầu khắp nơi.

**Chứng minh.**

Theo Cauchy–Schwarz cho hầu khắp $t$, rồi tích phân theo $t$,

$
\begin{aligned}
|V_k f(t)|^2&\le\left(\int_a^t|k(t,s)|^2\,\mathrm ds\right)\left(\int_a^t|f(s)|^2\,\mathrm ds\right),\\
\|V_k f\|_2^2&\le\|f\|_2^2\int_a^b\int_a^t|k(t,s)|^2\,\mathrm ds\,\mathrm dt\\
=\|f\|_2^2\|k\|_{L^2(\Delta)}^2.
\end{aligned}
$

Chọn phân hoạch hữu hạn đủ mịn để trên mỗi đoạn $J=[c,d]$ ta có $\|\lambda k\|_{L^2(\Delta_J)}<1/2$, với $\Delta_J=\{c\le s\le t\le d\}$. Điều này khả thi vì $|\lambda k|^2$ khả tích và $|\Delta_J|=(d-c)^2/2$.

Giả sử đã xác định $u$ trên $[a,c]$. Với đoạn đầu, tích phân lịch sử bằng 0. Trên $J$ đặt

$
\begin{aligned}
g_J(t)&=g(t)+\lambda\int_a^c k(t,s)u(s)\,\mathrm ds,\\
(P_J v)(t)&=g_J(t)+\lambda\int_c^t k(t,s)v(s)\,\mathrm ds.
\end{aligned}
$

Theo cận vừa chứng minh áp dụng cho phần lịch sử mở rộng bằng 0 và cho tam giác $\Delta_J$,

$
\begin{aligned}
\|g_J\|_{L^2(J)}&\le\|g\|_{L^2(J)}+|\lambda|\|k\|_{L^2(\Delta)}\|u\|_{L^2([a,c])},\\
\|P_Jv-P_Jw\|_{L^2(J)}&\le\tfrac12\|v-w\|_{L^2(J)}.
\end{aligned}
$

Theo [Định lý 2.2](02-functional-analysis.md#thm-contraction) trên không gian đầy đủ $L^2(J)$, tồn tại duy nhất điểm bất động trên $J$. Quy nạp qua hữu hạn đoạn cho nghiệm duy nhất trong $L^2(I)$.

$\square$

Đặt $\Theta(t)=u'(t)-\lambda k(t,t)u(t)$. Theo Leibniz,

$
\Theta(t)=g'(t)+\lambda\int_a^t k_t(t,s)u(s)\,\mathrm ds,\qquad\Theta(a)=g'(a).
$

Đừng bỏ hạng $k(t,t)u(t)$ khi chuyển từ đạo hàm nghiệm sang $\Theta$.

<a id="nhiet-p24"></a>

## Từ cốc nước đến hệ ma trận của Perfilieva et al. (2024)

Đây là bước giải số của mô hình đã lập. Bạn có thể đọc trước phép tính ba điểm dưới đây rồi quay lại sau Chương 7–8 để kiểm tra cách lập ma trận tổng quát. Theo hệ (46) [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)], sách dùng vectơ cột và ký hiệu

$
\mathbf G=F_hg,\quad K_{ij}=F_{ij}[k],\quad
p_{ji}=\int_0^{t_i}A_j(s)\,\mathrm ds,\quad
U_i=G_i+\lambda\sum_{j=1}^i p_{ji}K_{ij}U_j .
$

Ở đây $p_{ji}$ là diện tích của hàm cơ sở $A_j$ đến thời điểm $t_i$. Các $U_i$ là hệ số cần tìm để tái tạo $u_h(t)=\sum_i U_iA_i(t)$.

Với cốc nước, $\lambda=-\alpha$, $k=1$ nên $K_{ij}=1$ do bảo toàn hằng. Nếu công suất $P$ không đổi, $g(t)=u_0+(P/C)t$. Từ [Bổ đề 4.3](04-f-transform-1d.md#lem-moments) trên $N$ đoạn bằng nhau, $n=N+1$, $h=b/N$,

$
G_i=g(t_i)+\frac{Ph}{3C}\theta_i,\qquad
\theta_1=1,\quad\theta_n=-1,\quad\theta_i=0\ (1<i<n).
$

Hàng đầu có $p_{j1}=0$, nên $U_1=G_1$. Khi $i\ge2$, tính diện tích các tam giác cho $p_{1i}=p_{ii}=h/2$, $p_{ji}=h$ với $1<j<i$. Chuyển hạng chứa $U_i$ sang vế trái,

$
\begin{aligned}
U_i&=G_i-\alpha h\left(\tfrac12 U_1+\sum_{j=2}^{i-1}U_j+\tfrac12 U_i\right),\\
U_i&=\frac{G_i-\alpha h(U_1/2+\sum_{j=2}^{i-1}U_j)}{1+\alpha h/2}.
\end{aligned}
$

Tổng rỗng bằng 0. Khi $P\ne0$, $U_1-u_0=Ph/(3C)$ do lấy trung bình nguồn tại biên. Đây là sai số của phép rời rạc hóa, trong khi mô hình liên tục vẫn thỏa $u(0)=u_0$.

<a id="exm-cup-matrix"></a>

**Ví dụ 6.7 · Ba điểm chia và một bước kiểm tra bằng tay**

Với dữ liệu [Ví dụ 6.1](#exm-cup-data), lấy $t_1=0$, $t_2=300$, $t_3=600$ giây. Khi đó $P=0$, $\alpha h=1$, $G_i=60$ và

$
\begin{pmatrix}
1&0&0\\
1/2&3/2&0\\
1/2&1&3/2
\end{pmatrix}
\begin{pmatrix} U_1\\ U_2\\ U_3\end{pmatrix}
=\begin{pmatrix}60\\60\\60\end{pmatrix}.
$

Thế tiến cho

$
U_1=60,\qquad U_2=\frac{60-30}{3/2}=20,\qquad
U_3=\frac{60-30-20}{3/2}=\frac{20}3 .
$

Nhiệt độ gần đúng ở giây 300 là $20+U_2=40^\circ\mathrm C$, thấp hơn nghiệm giải tích khoảng $2{,}07^\circ\mathrm C$. Khi $P=0$, trừ hai hàng liên tiếp cho

$
U_{i+1}=\frac{1-\alpha h/2}{1+\alpha h/2}\,U_i .
$

Với $N=4$, $h=150$ giây, tỉ số là $3/5$. Tại giây 300 được $20+60(3/5)^2=41{,}6^\circ\mathrm C$. Kiểm tra lại bằng [thanh trượt số đoạn](#mo-phong-nhiet).

**Kiểm tra tính hợp lý.** Nếu $\alpha h>2$ trong bài nguội tự do thì tỉ số rời rạc âm dù nghiệm đúng $u_0e^{-\alpha t}$ luôn dương khi $u_0>0$. Khả nghịch của hệ chưa bảo đảm mọi tính chất vật lý được bảo toàn. Ngược lại, nếu nghiệm tính đã gần nghiệm giải tích mà cả hai còn cách xa số đo thực, hãy kiểm tra dữ liệu, tham số và giả thiết về truyền nhiệt.

**Trường hợp hạt nhân có tuổi.** Với [Phương trình đổi mới](#eq-renewal-workshop), P24 lấy trung bình hai biến trên hình vuông còn mô hình chỉ cần tam giác $s\le t$. Có thể chọn phần mở rộng trơn $k(t,s)=\mu e^{-\mu(t-s)}$ trên cả hình vuông hữu hạn. Phần $s>t$ chỉ phục vụ tích phân tính $K_{ij}$, không được diễn giải là xác suất ở tuổi âm. Xem phần xử lý miền thiếu của Chương 5.

## Chế tạo một bài toán có nghiệm biết trước

Chọn $u,k,\lambda$, đặt $g=u-\lambda V_ku$. [Định lý 6.1](#thm-volterra) bảo đảm chính $u$ là nghiệm duy nhất. Bộ $\mathsf T$ dùng $[0,1]$ và $\lambda=1$ trừ chỗ ghi riêng.

<a id="exm-manufacture"></a>

**Ví dụ 6.8 · Chế tạo nguồn và kiểm tra bằng đạo hàm**

Đặt $u=t^2$, $k=t-s$, $\lambda=1$ và $a=0$. Tích phân bằng $t\cdot t^3/3-t^4/4=t^4/12$ nên chọn $g=t^2-t^4/12$. Kiểm tra độc lập bằng $(u-g)''=t^2$ và $(u-g)(0)=(u-g)'(0)=0$. Hai hàm có cùng đạo hàm hai sai khác một hàm affine, hai điều kiện đầu buộc hiệu bằng 0. Bài này mang mã P6.

| Mã | Hạt nhân | Nghiệm và ngoại lệ |
|---|---|---|
|P1|$t-s$|$\cos t$, $\lambda=-1$|
|P2|$t-s$|$1-\sinh t$|
|P3|$e^{ts}$|$e^t$|
|P4|$1$|$e^t-1$, nguồn $t$|
|P5|$1+ts$|$e^{-t}$|
|P6|$t-s$|$t^2$|
|P7|$(t-s)^2$|$e^t$ trên $[0,2]$|
|P8|$e^{s-t}$|$\sqrt t$|

P8 là lựa chọn cụ thể cho trường hợp kém trơn. Trong mã, đổi $s=a+(t-a)z^2$ khi chế tạo nguồn để loại điểm gấp của căn ở 0. Kiểm tra độc lập bằng tích phân thích nghi theo $s$.

![H6.5 · Nghiệm và nguồn trên tám bài thử. P8 có tiếp tuyến đứng tại đầu trái.](../assets/figs/ch06_fig05_test_suite.svg)

<a id="vi-tich-phan"></a>

## Chuyển từ phương trình vi tích phân về Volterra

Trong mô hình có trí nhớ, lịch sử đôi khi xác định **tốc độ** thay đổi của đại lượng quan sát. Muốn dùng phương pháp đã học, hãy cộng các tốc độ từ thời điểm đầu đến hiện tại. Đây là bài mở rộng của giáo trình. P24 xét phương trình tích phân loại hai.

<a id="prp-ide-volterra"></a>

**Mệnh đề 6.6 · Loại đạo hàm bằng phép tích phân**

Cho $a<b$, $I=[a,b]$, $\Delta=\{(t,s):a\le s\le t\le b\}$, $g\in C(I)$, $k\in C(\Delta)$ và $u_0\in\mathbb R$. Hai bài toán sau có cùng một nghiệm duy nhất.

$
\begin{aligned}
&u\in C^1(I),\qquad u'(t)=g(t)+\int_a^t k(t,s)u(s)\,\mathrm ds,\quad u(a)=u_0,\\
&u\in C(I),\qquad u(t)=\widetilde g(t)+\int_a^t L(t,s)u(s)\,\mathrm ds,
\end{aligned}
$

với $\widetilde g(t)=u_0+\int_a^t g(r)\,\mathrm dr$ và $L(t,s)=\int_s^t k(r,s)\,\mathrm dr$.

**Chứng minh.**

**Chiều thuận.** Tích phân phương trình thứ nhất từ $a$ tới $t$. Sau khi tách phần nguồn ta có

$
\begin{aligned}
u(t)-\widetilde g(t)
&=\int_a^t\int_a^r k(r,s)u(s)\,\mathrm ds\,\mathrm dr\\
&=\int_a^t\left(\int_s^t k(r,s)\,\mathrm dr\right)u(s)\,\mathrm ds .
\end{aligned}
$

Tích phân tuyệt đối hữu hạn vì bị chặn bởi $\|k\|_\infty\|u\|_\infty(t-a)^2/2$. Đổi thứ tự theo Fubini trên miền $a\le s\le r\le t$ cho dòng cuối. Cận dưới của tích phân trong là $s$ vì lịch sử tại $s$ chỉ bắt đầu góp phần từ $r=s$.

**Tồn tại và chiều ngược.** Viết $L(t,s)=(t-s)\int_0^1 k(s+y(t-s),s)\,\mathrm dy$. Tính liên tục đều của $k$ trên $\Delta$ cho $L$ liên tục. Áp dụng [Định lý 6.1](#thm-volterra) với $\lambda=1$ cho nghiệm liên tục duy nhất. Tại $t=a$ tích phân bằng 0. Vì $\partial_t L(t,s)=k(t,s)$ liên tục và $L(t,t)=0$, quy tắc Leibniz cho

$
u'(t)=g(t)+L(t,t)u(t)+\int_a^t\partial_tL(t,s)u(s)\,\mathrm ds
=g(t)+\int_a^t k(t,s)u(s)\,\mathrm ds.
$

Vế phải liên tục nên $u\in C^1(I)$, với đạo hàm một phía ở hai đầu.

$\square$

**Kiểm tra bằng dao động điều hòa.** Với $a=0$, $u_0=1$, $g=0$, $k=-1$ ta được $L(t,s)=-(t-s)$. Nghiệm $\cos t$ thỏa $u'(t)=-\sin t=-\int_0^t\cos s\,\mathrm ds$. Đây chính là cách thu được hạt nhân của ví dụ dao động đầu chương.

<a id="cor-ide-derivative"></a>

**Hệ quả 6.2 · Khôi phục tốc độ từ nghiệm gần đúng**

Đặt $v_h(t)=g(t)+\int_a^t k(t,s)u_h(s)\,\mathrm ds$ với $u_h$ liên tục. Nếu phép cầu phương cho kết quả $\widehat v_h$ thỏa $\|\widehat v_h-v_h\|_\infty\le\eta_h$, thì

$
\|u'-\widehat v_h\|_\infty\le (b-a)\|k\|_\infty\|u-u_h\|_\infty+\eta_h.
$

**Chứng minh.**

Trừ hai biểu thức dưới dấu tích phân cho $|u'(t)-v_h(t)|\le\int_a^t\|k\|_\infty\|u-u_h\|_\infty\,\mathrm ds$. Lấy supremum rồi dùng bất đẳng thức tam giác.

$\square$

Phân biệt $v_h$ với đạo hàm của đường gấp khúc, vốn có thể không tồn tại tại nút. Ngay cả với $u_n(t)=\sin(nt)/n$ trên $[0,1]$, $\|u_n\|_\infty\le1/n$ nhưng $\|u_n'\|_\infty=1$.

**Tự kiểm tra.** Đặt $u_0=0$, $a=0$, $g=1$, $k=1$. Tự tìm $L$ và kiểm tra cả điều kiện đầu lẫn dấu của tích phân.

<details>
<summary>Kiểm tra bằng cách đạo hàm</summary>

$L(t,s)=t-s$, $\widetilde g(t)=t$. Lấy đạo hàm hai lần được $u''=u$, $u(0)=0$, $u'(0)=1$, nên $u(t)=\sinh t$. Thay lại cho $1+\int_0^t\sinh s\,\mathrm ds=\cosh t=u'(t)$.

</details>

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Với $u=t^2$, $k=1$, $\lambda=1$, $a=0$ hãy chế tạo $g$. Kiểm tra lại bằng Leibniz.
2. Tính $V^m1$. Vì sao thay $t$ bằng $b$ quá sớm trong bước quy nạp làm mất $m!$?

3. Với $g=k=1,a=0,\lambda=2$, so sánh các tổng Picard $m=1,3,6$ tại $t=1$. Đọc Mục 1, Definition 5 (16), Definition 7 (29), (43) và Theorem 4 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)]. Ghi lại nơi chuyển từ $L^2$ sang $C(I)$ và giải thích vì sao cần chuyển.
4. Tính $\|V\|$ trên đoạn dài $\ell$.

5. Với $k=t-s$, tính $V_k1$ rồi tìm chuẩn.
6. Giải $u=1-2Vu$ trên $[0,1]$.

7. Viết ba tổng Picard đầu cho $g=k=1,a=0,\lambda=1$, bắt đầu tại nguồn.
8. Với $g=1$ và $k=t-s$, tìm $V_k^21$ trên đoạn đơn vị.

9. Chứng minh tính duy nhất chỉ bằng cận lũy thừa.
10. Với nhân Fredholm 1 trên đoạn đơn vị và $\lambda=1$, thử nguồn 1.

11. Thay nguồn bằng 0 trong bài trước.
12. Chế tạo P6 với $u=t^2,k=t-s,\lambda=1$.

13. **Tự dẫn xuất.** Tính $\Theta(t)$ cho P3.
14. Kiểm tra nguồn P3 không cần cầu phương.

15. Nếu $\|\delta g\|_\infty\le10^{-4}$, $M=\ell=|\lambda|=1$, chặn nhiễu nghiệm khi giữ nhân cố định.
16. Nêu lý do không áp dụng trực tiếp cận nội suy $C^2$ cho P8.

[Đối chiếu bài 1–16](../appendices/solutions.md#volterra)

<a id="luyen-06"></a>

### Nghiệm, nguồn và độ ổn định

17. **Nghiệm chế tạo.** Lấy $k=t+s$, $\lambda=2$, $u=1+t$ trên $[0,1]$. Tìm $g$ và kiểm tra tại $t=1/2$.
18. **Dừng lặp.** Với $k=g=1,\lambda=2$ trên đoạn đơn vị, tìm số hạng cuối nhỏ nhất để cận Taylor trong sách bảo đảm sai số dưới $10^{-3}$.
19. **Đạo hàm biên.** Với $k(t,s)=1+ts$ và $g=1$, tính $u(0),u'(0),u''(0)$ khi $\lambda=1$.
20. **Ổn định.** Với $M=\ell=1,\lambda=-2$, $\|g-\widehat g\|\le10^{-4}$ và $\|k-\widehat k\|\le10^{-3}$, biết $\|\widehat u\|\le3$. Chặn sai số nghiệm.
21. **Đổi khoảng.** Viết phương trình sau phép đổi $t=a+\ell x$, $s=a+\ell y$. Hệ số nào trong cận giai thừa không đổi?
22. **Lập phương trình từ lời văn.** Một bể khuấy đều có 100 lít dung dịch. Nước chứa 2 gam muối mỗi lít vào bể với lưu lượng 3 lít/phút. Dung dịch ra cùng lưu lượng. Ban đầu bể có 50 gam muối. Chọn ẩn, lập phương trình Volterra, xác định $g,\lambda,k$ rồi kiểm tra giới hạn dài hạn.
23. **Suy ra tham số.** Trong phòng $20^\circ\mathrm C$, nước nguội tự do từ $80^\circ\mathrm C$ xuống $50^\circ\mathrm C$ sau 5 phút. Tính $H/C$ theo phút và theo giây, rồi dự đoán nhiệt độ sau 15 phút. Có xác định riêng được $H$ và $C$ không?
24. **Đổi quy luật nhiệt.** Nếu nhiệt độ phòng là hàm đã biết $T_a(t)$ và ẩn cần tìm là nhiệt độ theo thang Celsius $T(t)$, hãy lập phương trình tích phân khi $P(t)$ đã biết. Chỉ ra phần nào thuộc $g$.
25. **Hạt nhân đổi mới.** Trong mô hình xưởng, cho $g_0=4$, $p=0{,}6$, $\mu=0{,}5$ mỗi tháng. Tính đóng góp của riêng các thiết bị lắp trong hai tháng đầu vào tốc độ thay thế ở tháng thứ 5. Đối chiếu với toàn bộ lịch sử.
26. **Kiểm tra phép rời rạc hóa.** Với cốc nước ở [Ví dụ 6.1](#exm-cup-data), đặt $P=6$ W, chia 600 giây thành 4 đoạn đều. Tính $G_1,G_2,G_5$, $U_1,U_2$. So sánh $T_h(0)$ với nhiệt độ ban đầu. Điều gì thay đổi khi tăng gấp đôi số đoạn?
27. **Loại một hay loại hai?** Máy đo trả về $y(t)=\int_0^t e^{-2(t-s)}u(s)\,\mathrm ds$ với tín hiệu $u$ liên tục. Nếu đã biết $y$ và cần tìm $u$, đây là bài toán loại nào? Tìm công thức khôi phục. Nếu hệ có phản hồi $u=g+3y$, viết phương trình cho $u$ khi $g$ đã biết.

[Đối chiếu bài 17–27](../appendices/solutions.md#loi-06)
