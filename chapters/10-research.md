# Chương 10 · Tái lập và đọc phản biện

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/10-research.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#buoi-10-1) | Mẫu hữu hạn cho biết gì về chuẩn đều? | Kẹp sai số bằng nội suy từng đoạn con. | Chọn mật độ đo để độ rộng cận dưới $10^{-5}$ cho P4 với $N=8$. |
| [2](#buoi-10-2) | So hai phương pháp thế nào cho công bằng? | Chọn lưới theo cùng dung sai. | Viết phiếu kết luận mới cho P3, nêu rõ nguồn. |

<a id="buoi-10-1"></a>

## Ghi cấu hình trước khi chạy

Một bảng sai số tại chín điểm có trả lời được câu hỏi về chuẩn cực đại không? Ta sẽ chạy lại ba bài toán trong Mục 7 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 17-19], giữ riêng dữ liệu chép từ bảng, kết quả tính theo định nghĩa và các phép thử thay đổi quy ước.

Mỗi hàng đo phải ghi số khoảng $N$, số nút $n=N+1$, bước $h$, quy ước biên, số điểm Gauss mỗi ô và tập điểm đánh giá. Trước khi so với số in, kiểm tra $(t-a)/h$ có là số nguyên không. Nếu không, nội suy sai số giữa hai mẫu còn kèm phần sai số của dây cung.

<a id="def-reproduction"></a>

**Định nghĩa 10.1 · Đối tượng so sánh**

Với điểm in $t_j$, đặt $d_j=|u(t_j)-u_h(t_j)|$, $p_j$ là sai số đã in và $\Delta_j=d_j-p_j$. Nếu $p_j>0$ thì $R_j=d_j/p_j$. Nếu $p_j=0$, giữ $\Delta_j$ và độ phân giải bản in, không chia cho 0. Một phép tái lập phải nêu phương trình, cách lập ma trận, lưới, điểm đánh giá và quy tắc làm tròn.

<a id="exm-round"></a>

**Ví dụ 10.1 · Làm tròn có giải thích được chênh lệch?**

Giả sử bảng ghi $2{,}34\cdot10^{-5}$ sau làm tròn gần nhất. Nửa đơn vị cuối là $0{,}005\cdot10^{-5}$. Giá trị $2{,}344\cdot10^{-5}$ tương thích, còn $2{,}36\cdot10^{-5}$ nằm ngoài khoảng. Đây là ví dụ giả định để luyện cách đọc cột lũy thừa. Nếu bảng dùng cắt chữ số thì phải thay khoảng kiểm tra.

## Kiểm tra nghiệm chính xác và dữ liệu P24

<a id="lem-check-source"></a>

**Bổ đề 10.1 · Nhận diện một tích phân bằng đạo hàm**

Với $v\in C[0,1]$, $Jv(t)=\int_0^t(t-s)v(s)\,\mathrm ds$ là hàm duy nhất có đạo hàm hai bằng $v$ và cả giá trị lẫn đạo hàm đầu tại 0 bằng 0.

**Chứng minh.**

Đặt $A(t)=\int_0^t v(s)\,\mathrm ds$, $B(t)=\int_0^t s v(s)\,\mathrm ds$. Theo định lý cơ bản của giải tích,

$
\begin{aligned}
Jv(t)&=tA(t)-B(t),\qquad Jv(0)=0,\\
(Jv)'(t)&=A(t)+tv(t)-tv(t)=A(t),\qquad (Jv)'(0)=0,\\
(Jv)''(t)&=A'(t)=v(t).
\end{aligned}
$

Nếu $w$ cũng thỏa các điều kiện, đặt $d=w-Jv$. Khi đó

$
d'(t)=d'(0)+\int_0^t d''(s)\,\mathrm ds=0,\qquad d(t)=d(0)+\int_0^t d'(s)\,\mathrm ds=0.
$

$\square$

<a id="exm-p-one"></a>

**Ví dụ 10.2 · P1 và Example 2 của P24**

Với $u+Ju=1$, $k=t-s,\lambda=-1,g=1$, ta có $J\cos t=1-\cos t$. Thay vào cho đúng 1. Dùng $n=101$, $h=1/100$. Bài báo minh họa 11 tọa độ cách nhau $0{,}1$. Không dùng ma trận con 11 hàng để giải thay hệ 101 ẩn.

<a id="exm-p-two"></a>

**Ví dụ 10.3 · P2 và Example 3 của P24**

Với $u-Ju=1-t-t^2/2$, $\lambda=1$, thử $u=1-\sinh t$. Ta có $J1=t^2/2$ và $J\sinh t=\sinh t-t$ theo hai điều kiện đầu. Trừ $Ju$ cho đúng nguồn. Dùng $n=91$, $h=1/90$.

<a id="exm-p-three"></a>

**Ví dụ 10.4 · P3 và Example 4 của P24**

Với $k=e^{ts}$, $\lambda=1$, $u=e^t$, tích phân là $\int_0^t e^{(t+1)s}\,\mathrm d s=(e^{t(t+1)}-1)/(t+1)$. Do đó $g(t)=e^t-(e^{t(t+1)}-1)/(t+1)$. Bảng 3 ghi $n=10,50,100$. Nếu $n$ đếm cả hai đầu, $t=0{,}5$ không phải nút của bất kỳ lưới nào trong ba lưới đó. Ta đánh giá hàm tái tạo tuyến tính tại các điểm ghi trong bảng.

**Kiểm thử độc lập.** Ngoài ba ví dụ, mã chạy `linear` với $u=e^t-1,g=t$, `square` với $u=t^2,g=t^2-t^3/3$, và `zero` với $u=g=0$, đều có $k=\lambda=1$. Trường hợp cuối phải cho chính xác 0, không tính log của sai số.

Các mã E2–E4 trong CSV lịch sử tương ứng P1–P3. Hai bài `square` và `zero` là kiểm tra bổ sung, không thay P6 và P8. Bảng nguồn riêng có 45 giá trị đã chép từ bài báo (trong gói thực hành).

Dùng Gauss–Legendre $q=4$ mỗi sườn, Python và NumPy số thực 64 bit. Cột **F** dùng (3), (10) ở mọi nút. Cột **Biên** thay riêng phép lấy trung bình tại mỗi đầu bằng mẫu điểm, theo từng trục, đúng như $F_h^*$. Cột **Mẫu** thay mọi trung bình bằng mẫu điểm. Hai cột cuối là thí nghiệm chẩn đoán. Tất cả số dưới đây là sai số tuyệt đối tại $t=0{,}5$.

|Ví dụ|$n$|Bài báo|F|Biên|Mẫu|
|---|---:|---:|---:|---:|---:|
|2|101|9.99e−7|1.367e−5|9.988e−7|9.988e−7|
|3|91|6.59e−7|3.444e−5|6.297e−7|1.094e−5|
|4|10|1.90e−3|1.494e−3|6.485e−5|4.781e−3|
|4|50|7.64e−5|5.340e−5|6.063e−6|1.584e−4|
|4|100|8.49e−6|1.310e−5|1.520e−6|3.877e−5|

Có thể kiểm tra ngay bước S2 của Example 2. Tại cặp $(0,0{,}1)$, mômen cho $K_{1,11}=1/300-0{,}1=-0{,}096666\ldots$. Giá trị tại nút là $-0{,}1$. Khi làm tròn một chữ số thập phân như hình ma trận in, cả hai đều hiện $-0{,}1$. Bản thân hình ấy chưa phân biệt hai quy ước. Nếu sửa biên, vì $t-s$ affine từng biến và nguồn hằng nên cột Biên và Mẫu trùng nhau về lý thuyết. Với Example 3, $g$ bậc hai, còn sai lệch $-h^2/12$ tại nút trong ngay cả sau hiệu chỉnh biên.

Tải 45 dòng đối chiếu (trong gói thực hành) để xem chín điểm của từng cấu hình, gồm phép tính lại F với $q=8$. Kết quả ở giữa đoạn không khớp hoàn toàn các bảng in. Tăng $q$ từ 4 lên 8 hầu như không thay đổi các chữ số đang báo cáo. Không có mã MATLAB gốc trong bộ tài liệu này để xác định cách tính nội bộ của tác giả.

Trong H10.1, quy ước **giá đầy đủ** dùng thác triển ba điểm theo từng biến và giữ đủ hai sườn. Cột Biên trong bảng trên dùng giá trị tại nút đầu và cuối. Hai biến thể khác nhau, dù cùng khớp một số dữ liệu affine.

![H10.1 · Tỉ số sai số tính lại trên sai số in tại chín điểm của năm cấu hình. Giá trị 1 nghĩa là khớp tại độ chính xác đang báo cáo.](../assets/figs/ch10_fig01_reproduction_ratio.png)

## Độ đo và sai số của bậc quan sát

<a id="def-error-report"></a>

**Định nghĩa 10.2 · Bốn miền đo**

Gọi $e=u-u_h$. Dùng $e_{\mathrm{int}}=\max_{1<i<n}|e(t_i)|$ cho nút trong, $e_{\mathrm{bd}}=\max(|e(a)|,|e(b)|)$ cho hai biên, $e_{\mathrm{all}}=\max(e_{\mathrm{int}},e_{\mathrm{bd}})$ cho mọi nút và $E_m$ cho max trên lưới chia mỗi ô thành $m$ khoảng con. Chỉ số $m$ ở $E_m$ biểu thị số khoảng con để **đo**, giữ nguyên nghiệm đã tính. Tại $m=1$, $E_1=e_{\mathrm{all}}$. Khi dùng ký hiệu $E(N)$ ở mục bậc quan sát, ta giữ $m$ cố định, còn $N$ là số ô của lưới giải.

<a id="prp-sup-certified"></a>

**Mệnh đề 10.1 · Kẹp chuẩn đều bằng mẫu bổ sung**

Nếu $u\in C^2(I)$ và $u_h$ affine từng ô thì $E_m\le\|u-u_h\|_\infty\le E_m+\|u''\|_\infty h^2/(8m^2)$.

**Chứng minh.**

Gọi $J$ là một đoạn con của lưới đo, độ dài $h/m$, và $\Pi_J$ là nội suy affine trên $J$. Vì $u_h$ affine trên ô chứa $J$, ta có $\Pi_Ju_h=u_h$. Với $e=u-u_h$,

$
\begin{aligned}
e&=(u-\Pi_J u)+\Pi_J e,\\
\|e\|_{\infty,J}&\le\|u-\Pi_J u\|_{\infty,J}+\max_{x\in\partial J}|e(x)|\\
&\le \tfrac18(h/m)^2\|u''\|_\infty+E_m .
\end{aligned}
$

Dòng cuối dùng [Định lý 3.1](03-approximation.md#thm-interpolation) trên $J$. Lấy cực đại theo $J$ cho cận trên. Cận dưới do mọi điểm đo đều thuộc $I$.

$\square$

<a id="exm-grid-bound"></a>

**Ví dụ 10.5 · Chọn mật độ đo**

Với P3, $\|u''\|_\infty=e$. Tại $h=0{,}1$ muốn phần chưa quan sát không quá $10^{-6}$, cần $m\ge0{,}1\sqrt{e/(8\cdot10^{-6})}\approx58{,}29$. Dùng 64 đoạn con đạt yêu cầu. Với P8 phải thay bằng cận môđun liên tục vì đạo hàm của $\sqrt t$ không bị chặn tại 0.

Trong bảng dùng $n=11,21,41,81,161,321$, $m=64$ và $E_N^\circ=e_{\mathrm{int}}$ với $N=n-1$. Tính $L^1,L^2$ gần đúng bằng hình thang trên cùng lưới cho $|e|,|e|^2$ rồi lấy căn với $L^2$.

<a id="def-observed"></a>

**Định nghĩa 10.3 · Bậc quan sát**

Nếu $E_h\approx Ch^p$ với $C>0$, lấy tỉ số hai lưới khử $C$, cho bậc quan sát $p_h=\log_2(E_h/E_{h/2})$. Với bước không giảm một nửa phải dùng mẫu số $\log(h/h')$ khi chia các log tự nhiên. Không tính khi một sai số bằng 0.

**Thử trên hình.** Chọn E2 và cách tính F. Tăng số lưới rồi đổi sang hiệu chỉnh biên (ends) hoặc lấy mẫu (sample). So bậc của sai số toàn lưới với bậc tại nút trong.

**Dự đoán.** Với hàm bậc nhất, đổi cách xử lý hai đầu có đổi bậc đo được không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Kiểm tra sai số ở nút biên trước khi lấy logarit của tỉ số.

|F gốc|$E_{64}$, 81 nút|$E_{64}$, 161 nút|$E_N^\circ$, 161 nút|$p_h$|
|---|---:|---:|---:|---:|
|Example 2|3.501e−3|1.752e−3|6.510e−6|0.999|
|Example 3|6.368e−3|3.199e−3|1.437e−5|0.993|
|Example 4|1.941e−2|9.717e−3|4.749e−5|0.998|
|Nguồn $t$|4.167e−3|2.083e−3|2.627e−5|1.000|

<a id="thm-order"></a>

**Định lý 10.1 · Độ tin cậy của bậc quan sát (T11)**

Xét cùng một phép đo trên các lưới $N,2N$ khoảng. Nếu $E(N)=CN^{-p}(1+\eta_N)$, $C>0$, $\eta_N\to0$, thì $p_N=\log_2(E(N)/E(2N))\to p$. Khi $|\eta_N|,|\eta_{2N}|\le r<1$,

$
|p_N-p|\le\frac{|\eta_N|+|\eta_{2N}|}{(1-r)\log 2}.
$

**Chứng minh.**

Khi $|\eta_N|,|\eta_{2N}|\le r<1$, hai sai số dương. Chia hai biểu thức rồi lấy logarit,

$
\begin{aligned}
\frac{E(N)}{E(2N)}&=\frac{CN^{-p}(1+\eta_N)}{C(2N)^{-p}(1+\eta_{2N})}\\
=2^p\frac{1+\eta_N}{1+\eta_{2N}},\\
p_N-p&=\frac{\log(1+\eta_N)-\log(1+\eta_{2N})}{\log 2}.
\end{aligned}
$

Nếu $\eta_N=\eta_{2N}$ thì $p_N=p$. Nếu khác nhau, áp dụng [Định lý 1.3](01-real-analysis.md#thm-lagrange) cho $x\mapsto\log(1+x)$ giữa hai giá trị này. Tồn tại $\xi$ nằm giữa chúng sao cho

$
|p_N-p|=\frac{|\eta_N-\eta_{2N}|}{(1+\xi)\log2}
\le\frac{|\eta_N|+|\eta_{2N}|}{(1-r)\log2}.
$

Do $\eta_N\to0$, có thể chọn $r=1/2$ cho mọi $N$ đủ lớn. Khi đó vế phải tiến về 0.

$\square$

**Thử trên hình.** Chọn $p=2$ và thay mức nhiễu. Thử xác định khoảng lưới có bậc gần 2. Khi sai số bị chặn dưới bởi nhiễu cố định thì giả thiết $\eta_N\to0$ có còn đúng không?

**Dự đoán.** Giữ nhiễu dương cố định, làm mịn mãi thì bậc quan sát tiến về đâu?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** So hai sai số liên tiếp khi phần nhiễu chiếm ưu thế.

<a id="cor-order-noise"></a>

**Hệ quả 10.1 · Nhiễu trên hai lần đo**

Giả sử $E(N),E(2N)>0$ và $\widetilde E(j)=E(j)(1+\varepsilon_j)$ với $|\varepsilon_j|\le\delta<1$ cho $j=N,2N$. Khi đó

$
|\widetilde p_N-p_N|\le\log_2\frac{1+\delta}{1-\delta}.
$

**Chứng minh.**

Khử tỉ số sai số ban đầu,

$
\begin{aligned}
\widetilde p_N-p_N&=\log_2\left(\frac{\widetilde E(N)E(2N)}{\widetilde E(2N)E(N)}\right)\\
=\log_2\frac{1+\varepsilon_N}{1+\varepsilon_{2N}}, \\
\frac{1-\delta}{1+\delta}&\le\frac{1+\varepsilon_N}{1+\varepsilon_{2N}}\le\frac{1+\delta}{1-\delta}.
\end{aligned}
$

Hàm $\log_2$ đồng biến và hai cận là nghịch đảo của nhau. Lấy logarit cho hai cận đối nhau nên suy ra bất đẳng thức trị tuyệt đối.

$\square$

![H10.2 · Bậc quan sát của P1–P7. Dải tô bao ba ước lượng cuối và giúp nhận diện những lưới chưa ổn định.](../assets/figs/ch10_fig02_observed_orders.svg)

Xem dữ liệu đầy đủ (trong gói thực hành) gồm sai số trái, phải, chuẩn tích phân, hai phần dư và thời gian, cùng môi trường chạy (trong gói thực hành). Thời gian là một lần gọi hàm giải gồm lập thành phần và hệ, không tính bước đo trên lưới dày. Nó phụ thuộc tải máy. [Phụ lục kiểm định](../appendices/verification.md) hướng dẫn chạy và diễn giải từng cột.

<a id="ba-cach-so-sanh"></a>

### Giữ cố định đại lượng nào?

Trước khi lập bảng, hãy viết một câu hỏi có thể trả lời từ các cột số liệu. Dùng chung bài toán, dữ liệu và chuẩn sai số.

| Đại lượng giữ cố định | Đại lượng so sánh | Câu hỏi |
|---|---|---|
| Lưới | Sai số và chi phí | Cùng độ phân giải, hai nghiệm khác nhau thế nào? |
| Dung sai $\delta$ | Chi phí nhỏ nhất đạt $\delta$ trên tập cấu hình đã thử | Cách nào cần ít công việc hơn để đạt yêu cầu? |
| Ngân sách $W$ | Sai số nhỏ nhất trong các lần chạy có chi phí $\le W$ | Cùng nguồn lực, cách nào cho nghiệm chính xác hơn? |

Nếu chưa có cấu hình nào đạt dung sai, ghi rõ phạm vi đã thử và để trống chi phí đạt chuẩn. Đừng lấy chi phí ở lưới mịn nhất thay cho đại lượng chưa đo được.

<a id="buoi-10-2"></a>

## Đối chứng ở cùng lưới và cùng ngân sách

Nyström–hình thang dùng $G_i=g(t_i)$ và $K_{ij}=k(t_i,t_j)$ trong cùng khung thế tiến. So trước ở cùng $N$, sau đó ấn định ngân sách và lấy lưới lớn nhất có trung vị ba lần chạy không vượt ngân sách. Thời gian gồm lập và giải hệ trên máy thực nghiệm, không gồm tính sai số. Bảng sau dùng $q=4$ cho sơ đồ F. Mỗi ô ghi số khoảng, mili giây và sai số $E_{64}$.

| Bài | Điều kiện | F | Nyström |
|---|---|---|---|
| P3 | $N=80$ | 80 / 2.038 / 0.0194 | 80 / 0.313 / 0.000348 |
| P3 | ≤ 5 ms | 80 / 2.038 / 0.0194 | 320 / 4.162 / 2.22e-05 |
| P7 | $N=80$ | 80 / 2.052 / 0.0601 | 80 / 0.871 / 0.000661 |
| P7 | ≤ 5 ms | 80 / 2.052 / 0.0601 | 160 / 1.194 / 0.000166 |

![H10.3 · Trên P3 và P7, mỗi điểm là một trung vị ba lần đo. So theo đường ngang để đọc chi phí cho một mức sai số.](../assets/figs/ch10_fig03_error_vs_time.svg)

Dữ liệu trên chỉ cho phép so sánh các cấu hình đã chạy. Khi nguồn có nhiễu, hãy đo thêm biến thiên của chính dữ liệu đưa vào vế phải.

<a id="exm-cost-report"></a>

**Ví dụ 10.6 · Đọc một cặp số trong bảng**

Tại P3 với $N=80$, tỉ số thời gian F trên Nyström là $2{,}038/0{,}313\approx6{,}51$. Tỉ số sai số là $0{,}0194/0{,}000348\approx55{,}7$. Hai tỉ số trả lời hai câu hỏi khác nhau và chỉ áp dụng cho cấu hình này. Để so cùng ngân sách, chuyển sang hàng có giới hạn 5 ms. Nếu đo lại, thay cả bảng thời gian và ghi ngày đo.

![H10.4 · RMS tại các nút trong của nguồn nhiễu theo số khoảng. Mỗi điểm gộp 30 lần mô phỏng độc lập.](../assets/figs/ch10_fig04_noise_rms.svg)

<a id="cung-dung-sai"></a>

## So sánh ở cùng dung sai

Hai phép giải có thể tốn xấp xỉ cùng số phép nhân trên một lưới nhưng cần số nút rất khác nhau để đạt một sai số định trước. Thí nghiệm sau do giáo trình xây dựng cho **P4**, $u(t)=e^t-1$, $g(t)=t$, $k=1$, $\lambda=1$ trên $[0,1]$.

**Quy ước trước khi chạy.** Thử $N=2^j$, $j=1,\ldots,8$, với $n=N+1$. So sánh phương pháp F dùng hai điểm Gauss mỗi đoạn với Nyström hình thang dùng mẫu nguồn. Tái tạo affine từng đoạn trong cả hai trường hợp. Với mỗi phương pháp, chọn $N$ nhỏ nhất **trong tập đã thử** thỏa cận trên $\le\delta$.

Vì $\|u''\|_\infty=e$ và $h=1/N$, áp dụng [Mệnh đề 10.1](#prp-sup-certified) với $m=64$ cho

$
E_{64}\le \|u-u_h\|_\infty\le D_N,\qquad
D_N=E_{64}+\frac{e}{8(64N)^2}.
$

Nếu $E_{64}>\delta$ thì loại lưới. Nếu $E_{64}\le\delta<D_N$ thì cần đo dày hơn để quyết định. Cận này đúng trong số học chính xác. Chương trình dùng số dấu phẩy động thông thường, chưa chặn sai số làm tròn bằng số học khoảng.

**Kết quả với $\delta=0{,}01$.** Bảng ghi lưới cuối bị loại và lưới đầu đạt yêu cầu. Tính tiêu chuẩn bằng số trước khi làm tròn.

| Phương pháp | $N$ | $E_{64}$ | $D_N$ | Số giá trị $k$ | Số tích với ẩn cũ |
|---|---:|---:|---:|---:|---:|
| F | 32 | 0,01041667 | 0,01041675 | 4 096 | 528 |
| F | 64 | 0,00520833 | 0,00520835 | 16 384 | 2 080 |
| Nyström | 4 | 0,03030015 | 0,03030533 | 15 | 10 |
| Nyström | 8 | 0,00814694 | 0,00814824 | 45 | 36 |

**Đọc một hàng.** Với F, [cận dưới từ đầu trái](08-convergence.md#p4-he) đã loại mọi $N<100/3$ do $1/(3N)>0{,}01$. Khi $N=64$, công thức ghép điểm Gauss của mã tổng quát cho $(2N)^2=16\,384$ giá trị hạt nhân và $65\cdot64/2=2\,080$ tích với ẩn cũ. Với Nyström tại $N=8$, các số đếm tương ứng là $9\cdot10/2=45$ và $9\cdot8/2=36$. Nếu tận dụng $k=1$ để bỏ qua việc lấy mẫu hạt nhân, phải đếm lại cho cả hai cách.

**Dự đoán.** Với $\delta=10^{-3}$, dùng $1/(3N)$ để dự đoán phương pháp nào chưa thể đạt trên tám lưới. Đặt $r=-\log_{10}\delta$ bằng 3. Trục ngang là $j=\log_2N$. Mỗi điểm ở trên hoặc đúng đường ngang thỏa $-\log_{10}D_N\ge r$. Chỉ xét các điểm nguyên trên trục ngang.

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Vì $1/(3\cdot256)>10^{-3}$, mọi lưới F đã thử đều bị loại. Nyström đạt lần đầu tại $N=32$ với $D_N\approx0{,}00054127$. Kết luận này giới hạn ở P4, tập lưới và chỉ tiêu sai số đã nêu. Để kết luận về thời gian chạy, cần đo riêng cả quá trình với cùng môi trường.

[Tải 16 dòng số liệu](../data/p4_tolerance.csv) và xem chương trình tái lập (trong gói thực hành). Để làm lại, dùng [hướng dẫn thực hành](09-complexity.md#thuc-hanh-chi-phi).

### Phiếu ghi nguồn cho một kết luận

Khi viết báo cáo, lập một dòng riêng cho mỗi kết luận. Ghi cả giới hạn của điều đã đối chiếu.

| Tác giả, năm và vị trí | Kết luận có căn cứ | Phần cần kiểm tra thêm |
|---|---|---|
| Perfilieva, Ziari, Nuraei và Pham (2024), §5, (46)–(48), tr. 15–16 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)] | Tìm hệ số từ hệ tam giác và tái tạo hàm. | Sai số giữa hai nút cần đánh giá riêng. |
| Cùng tác giả, §6.2, tr. 17 | Chi phí bậc hai theo số nút khi chi phí mỗi thành phần được giữ cố định. | Nếu $q$ tăng cùng $n$, cần đưa $q$ vào số đếm. |
| Thí nghiệm của giáo trình, 29/12/2026, bảng P4 và tệp CSV ở trên | Ở dung sai $0{,}01$, hai số nút đầu đạt là 65 và 9. | Chưa đo thời gian, chưa suy rộng sang hạt nhân khác. |

**Vận dụng.** Thay P4 bằng P3. Giữ nguyên quy tắc chọn lưới, tính lại $\|u''\|_\infty$ và viết một dòng kết luận có thể kiểm tra từ tệp kết quả. Nếu chưa chạy, ghi rõ đó là dự đoán.

## Đọc phản biện một kết quả

Ghi lượng từ trước khi đánh giá. Có được thay hàm theo $h$ không? Supremum lấy trên miền nào? Kiểm tra từng hằng số, đặc biệt đạo hàm nón, số ô và mẫu số của phép thế tiến. Khoanh các lần chuyển giữa $u$, $F_hu$, $\mathbf U_h$ và $u_h$. Dùng [mẫu đối chiếu](../appendices/verification.md) trước khi đọc kết quả lưu riêng.

<a id="exm-audit"></a>

**Ví dụ 10.7 · Kiểm tra một phát biểu có lượng từ**

Xét lập luận giả định “vì mọi $f\in C^2$ đều thỏa $\|T_h f\|\le h^2\|f''\|$ nên $\|T_h\|_{C\to C}=O(h^2)$”. Viết mục tiêu thành $\exists C,h_0\,\forall h<h_0\,\forall f$ với $\|f\|_\infty\le1$. Dãy $\sin(mt)$ có chuẩn bị chặn nhưng chuẩn đạo hàm hai tăng như $m^2$, nên phép suy luận thiếu một chặn chung. Muốn **bác chính kết luận** phải chọn một họ đầu vào cho cận dưới, như [Ví dụ 7.2](07-operational-matrix.md#exm-kernel-lower). Lỗi trong chứng minh và một phản ví dụ cho kết luận là hai mức thông tin khác nhau.

## Hướng nghiên cứu mở

Mỗi hướng dưới đây đều **cần khảo sát tính mới**. Chọn một giả thiết để thay, một chuẩn để đo và một lớp đối chứng trước khi tìm tài liệu.

| Hướng | Công cụ giáo trình cần |
|---|---|
| Hiệu chỉnh biên, nghiệm lặp | [Định lý 3.2](03-approximation.md#thm-trap), [Định lý 4.1](04-f-transform-1d.md#thm-inner), [Mệnh đề 6.4](06-volterra.md#prp-leibniz), R4–R5 |
| Quy ước biên khác | [Mệnh đề 3.9](03-approximation.md#prp-extension), [Định lý 4.1](04-f-transform-1d.md#thm-inner), R3 |
| Hạt nhân không trơn (như $\lvert k\rvert$) | [Mệnh đề 3.8](03-approximation.md#prp-kink), [Mệnh đề 5.6](05-f-transform-2d.md#prp-band), [Định lý 8.1](08-convergence.md#thm-stability), Phụ lục E |
| $F^m$ (bậc cao) | Phụ lục G |
| Nhân kỳ dị yếu, phân bậc | Phụ lục H, [Định lý 3.3](03-approximation.md#thm-gauss), [Định nghĩa 9.3](09-complexity.md#def-smoothing) |
| Phương trình phi tuyến | [Định lý 2.2](02-functional-analysis.md#thm-contraction), [Định lý 8.1](08-convergence.md#thm-stability) |
| Số mờ, hệ $2\times2$ | Phụ lục E |

Để mở rộng, so sánh thành phần đa thức của phép biến đổi F bậc một [[perfilieva2011higher](../references.md#ref-perfilieva2011higher)] và cách tái tạo bằng phân hoạch liên hợp [[perfilieva2016reconstruction](../references.md#ref-perfilieva2016reconstruction)]. Với phương trình phi tuyến, cần thay ổn định nghịch đảo tuyến tính bằng phân tích phụ thuộc nghiệm. Logic mờ tổng quát chỉ cần khi thay chính cách mô hình hóa dữ liệu. Trước khi nêu tính mới, rà nguồn số 31, 32, 36, 37, 41–43 của bài báo, trích dẫn về sau và các hiệu đính. Các câu hỏi này chưa được xác nhận là khoảng trống nghiên cứu.

**Một đề cương thực nghiệm mẫu.** Chọn $k=|t-s|$, giữ $g,\lambda$ và miền cố định. Đặt trước dự đoán về số cột chịu ảnh hưởng trên một hàng trong. Tính bảng sai số hệ số, tổng có trọng số trên mỗi hàng rồi mới tính nghiệm. Nếu số cột tăng theo $n$, quay lại chứng minh hình học của [Mệnh đề 5.6](05-f-transform-2d.md#prp-band). Nếu tổng hàng nhỏ mà nghiệm sai lớn, kiểm tra điều kiện ổn định. Một bảng duy nhất về chuẩn nghiệm không phân biệt được hai cơ chế này.

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Dùng hai hàng đầu Example 2 trong tệp sai số để tính một bậc quan sát. Tìm bậc riêng của sai số nút trong.
2. Với $n=10$, chỉ ra hai nút chứa $0{,}5$ và các trọng số tái tạo. Nếu hiểu $n$ là số ô thì kết quả hình học đổi thế nào?

3. Viết báo cáo một trang đối chiếu Tables 1–3 với (46). Nêu một điểm đã tái lập, một điểm chưa khớp, một phép thử có thể phân biệt hai giả thuyết. Không dùng đồ thị thay cho chứng minh.
4. Tự lập phiếu tái lập một cột của Table 1.

5. **Tự dẫn xuất.** Hai sai số có nhiễu tương đối không quá 1%. Chặn thay đổi của bậc log cơ số 2.
6. Thiết kế phép thử tách sai số nút và sai số giữa nút.

7. Viết quy tắc xử lý khi sai số báo bằng 0.
8. Thiết kế so sánh thời gian giữa hai sơ đồ.

[Đối chiếu bài 1–8](../appendices/solutions.md#tai-lap)

<a id="luyen-10"></a>

### Đọc số liệu và kiểm tra bậc

9. **Bước không chia đôi.** Hai lưới 11 và 16 nút cho sai số $0{,}009$ và $0{,}004$. Tính bậc.
10. **Độ phân giải báo cáo.** Sai số ở hai lưới là $0{,}0040$ và $0{,}0010$, làm tròn gần nhất tới $10^{-4}$. Tìm khoảng bậc nếu bước chia đôi.
11. **Hai chuẩn khác nhau.** Giả sử hai đầu sai $h/3$, các nút trong sai $h^2/6$. Tính bậc theo ba phép đo ở $h=0{,}1$ và $0{,}05$.
12. **Đối chiếu một hàng thực.** Mở bảng 45 dòng, lọc E2, $n=101,t=0{,}5$. Tính tỉ số cột F trên số in và so với cột Biên.
13. **Tìm phản ví dụ cho suy luận từ bậc.** Cho $E(h)=h^2(1+\tfrac12\cos(\pi\log_2 h))$. Chứng minh sai số đúng bậc hai nhưng bậc quan sát không có giới hạn trên $h=2^{-j}$.

[Đối chiếu bài 9–13](../appendices/solutions.md#loi-10)
