# Chương 7 · Ma trận toán tử Volterra

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/07-operational-matrix.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#buoi-7-1) | Vì sao phải chuyển vị? | Dựng ba cột diện tích và nhân thử. | Thay ba nút bằng bốn nút đều trên $[0,1]$. |
| [2](#buoi-7-2) | Hạt nhân đổi trọng số nào? | Dùng tích từng phần tử để suy ra tính tam giác. | Tính hàng cuối với $k(t,s)=ts$ trên ba nút. |

<a id="buoi-7-1"></a>

## Từ hàm đến một cột số

Đặt một nón tại $t_i$ và kéo cận trên của tích phân tới $t_j$. Ta vừa tính phần tử hàng $i$, cột $j$ của ma trận toán tử (*operational matrix*). Giữ thứ tự hai chỉ số này sẽ giúp hiểu tại sao một ma trận tam giác trên cuối cùng lại dẫn đến thế tiến.

Ta sẽ lần lượt trả lời hai câu hỏi. Tích phân của một tổ hợp nón xác định từ hệ số bằng cách nào? Khi đưa thêm hạt nhân, phải thay đổi phép nhân nào?

<a id="exm-column"></a>

**Ví dụ 7.1 · Chiều nhân ma trận**

Giả sử $\mathbf c=(2,4,8)^T$ là ba hệ số tái tạo tại $0,1/2,1$. Tích phân đến $1/2$ của đường nối là diện tích hình thang $(2+4)/4=3/2$. Đến 1 phải cộng thêm $(4+8)/4=3$. Vectơ kết quả bắt buộc là $(0,3/2,9/2)^T$. Dùng nó để thử xem nên nhân $P$ hay $P^T$.

<a id="p4-ma-tran"></a>

### P4 và ma trận ba nút

Vẽ ba nón rồi tô phần nằm bên trái mỗi cận $0,1/2,1$. Trước khi đọc tiếp, hãy ghi diện tích thành ba cột. Mỗi nửa nón có đáy $1/2$ và cao $1$ nên diện tích bằng $1/4$. Ở cận $1/2$ ta thấy hai nửa. Ở cận $1$ ta thấy lần lượt một, hai, một nửa nón.

$
P=\begin{pmatrix}
0&1/4&1/4\\0&1/4&1/2\\0&0&1/4
\end{pmatrix},\qquad
P^T\mathbf c=\frac14
\begin{pmatrix}
0&0&0\\1&1&0\\1&2&1
\end{pmatrix}\begin{pmatrix}2\\4\\8\end{pmatrix}
=\begin{pmatrix}0\\3/2\\9/2\end{pmatrix}.
$

Trong P4, $K_{ij}=1$ theo [phép tính trên hình vuông](05-f-transform-2d.md#p4-nhan). Mỗi diện tích được nhân với 1 nên $M_h=P^T$. Cột $\mathbf c$ chỉ dùng để thử chiều nhân. Cột nghiệm phải tìm bằng cách giải hệ ở [Chương 8](08-convergence.md#p4-he).

## Diện tích dưới một nón

<a id="def-operational"></a>

**Định nghĩa 7.1 · Ma trận nguyên hàm trên lưới**

Với $Vf(t)=\int_a^t f(s)\,\mathrm ds$, đặt $P=(p_{ij})_{i,j=1}^n$, $p_{ij}=(VA_i)(t_j)$. Hàng $i$ giữ nguyên hàm cơ sở, cột $j$ giữ cận trên.

<a id="prp-integrated-hat"></a>

**Mệnh đề 7.1 · Nguyên hàm và sai số trên từng sườn**

Với các nón tam giác đều, $\|VA_i-\Pi_hVA_i\|_\infty=h/8$ với mọi $i$, kể cả hai nón biên.

**Chứng minh.**

Với $1<i<n$, tích phân trên sườn trái bằng $\int_{t_{i-1}}^t(s-t_{i-1})/h\,\mathrm ds$. Trên sườn phải, trừ $\int_t^{t_{i+1}}(t_{i+1}-s)/h\,\mathrm ds$ khỏi $m_i$. Do đó

$
VA_i(t)=
\begin{cases}
0&t\le t_{i-1},\\
(t-t_{i-1})^2/(2h)&t_{i-1}\le t\le t_i,\\
h-(t_{i+1}-t)^2/(2h)&t_i\le t\le t_{i+1},\\
h&t\ge t_{i+1}.
\end{cases}
$

Với $i=1$ chỉ giữ sườn phải và phần hằng sau nó, thay khối lượng $h$ bằng $h/2$. Với $i=n$ chỉ giữ hai dòng đầu.

Đặt $t=l+\theta h$ trên một sườn có đầu trái $l$. Trừ nội suy tại hai đầu sườn,

$
\begin{aligned}
(VA_i-\Pi_h VA_i)(t)&=\tfrac h2(\theta^2-\theta)\quad\text{trên sườn tăng của }A_i,\\
(VA_i-\Pi_h VA_i)(t)&=\tfrac h2(\theta-\theta^2)\quad\text{trên sườn giảm của }A_i.
\end{aligned}
$

Các công thức cũng suy ra từ [Định lý 3.1](03-approximation.md#thm-interpolation) với $(VA_i)''=\pm1/h$ trên mỗi ô. Ngoài các sườn, sai số bằng 0. Vì $\max_{[0,1]}\theta(1-\theta)=1/4$ nên chuẩn bằng $h/8$. Đây là cận cho Lemma 3, (17)–(18).

$\square$

Với $j<i$, $p_{ij}=0$. Tại $j=i$, $p_{11}=0$, $p_{ii}=h/2$ nếu $i>1$. Khi $j>i$, $p_{ij}=m_i$. Hàng cuối chỉ có $p_{nn}=h/2$. Corollary 1, (20) cho ma trận đúng theo quy ước này. Cụ thể

$
P_3=\frac h2\begin{pmatrix}0&1&1\\0&1&2\\0&0&1\end{pmatrix},
\qquad
P_5=\frac h2\begin{pmatrix}
0&1&1&1&1\\0&1&2&2&2\\0&0&1&2&2\\0&0&0&1&2\\0&0&0&0&1
\end{pmatrix}.
$

Kiểm tra cột bằng $\sum_i p_{ij}=\int_a^{t_j}\sum_i A_i=t_j-a$. Với $\mathbf c$ cột, $(VR_h\mathbf c)(t_j)=\sum_i p_{ij}c_i=(P^T\mathbf c)_j$. Do đó

<a id="cor-column"></a>

**Hệ quả 7.1 · Tổng cột và bảo toàn hàm hằng**

Với $p_{ij}$ của [Định nghĩa 7.1](#def-operational), $p_{i1}=0$. Khi $j>1$,

$
p_{ij}=\begin{cases}h/2&i=1\text{ hoặc }i=j,\\ h&1<i<j,\\0&i>j.\end{cases}
\qquad \sum_i p_{ij}=t_j-a .
$

**Chứng minh.**

Cận $t_1=a$ cho tích phân bằng 0. Với $j>1$, dùng [Mệnh đề 7.1](#prp-integrated-hat) trên từng ô,

$
\begin{aligned}
p_{ij}&=\sum_{k=1}^{j-1}\int_{t_k}^{t_{k+1}} A_i(s)\,\mathrm ds\\
=\tfrac h2\sum_{k=1}^{j-1}(\delta_{ik}+\delta_{i,k+1}),\\
\sum_i p_{ij}&=h/2+(j-2)h+h/2=(j-1)h.
\end{aligned}
$

$\square$

**Thử trên hình.** Chọn $P$ và tra lần lượt $(1,1),(1,2),(2,2)$. Sau đó chuyển sang $M$ để thấy tam giác đổi phía.

**Dự đoán.** Đổi từ $P$ sang $M$ thì nửa nào của ma trận bị triệt tiêu?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** So sánh hai chỉ số trước và sau phép chuyển vị.

![H7.1 · Nguyên hàm của từng nón là đường cong bậc hai trên hai sườn. Các chấm đánh dấu đúng diện tích tại nút.](../assets/figs/ch07_fig01_integrated_basis.svg)

![H7.4 · Khi cận trên đi qua đỉnh, tích phân của nón trong tăng từ 0 tới h/2 rồi h. Nón đầu chỉ có một sườn.](../assets/figs/ch07_fig04_area_sliding.svg)

<details>
<summary>Thử trên hình H7.4 · Chọn nón và dịch cận tích phân</summary>
<p><strong>Dự đoán.</strong> Khi cận trên đi qua hết giá đỡ, diện tích có tiếp tục tăng không?</p>
*Hình động có trong bản Quarto.*
<p><strong>Giải thích.</strong> Dùng đạo hàm của nguyên hàm để giải thích đoạn nằm ngang.</p>
</details>

![H7.3 · Tổng cột bằng chiều dài đoạn tích phân. Phần chênh rất nhỏ trên máy do số học hữu hạn.](../assets/figs/ch07_fig03_column_sums.svg)

## Toán tử tích phân trên lưới

<a id="def-vh"></a>

**Định nghĩa 7.2 · Toán tử tích phân rời rạc**

Vì $(VR_h\mathbf c)(t_j)=(P^T\mathbf c)_j$, đặt $\mathbf c=F_hf$ rồi nối các mẫu đầu ra. Khi ấy

$
V_h=R_hP^TF_h=\Pi_h VQ_h.
$

Đẳng thức này định nghĩa toán tử xấp xỉ. Nó không khẳng định $V_h=V$.

<a id="prp-vh-error"></a>

**Mệnh đề 7.2 · Hai cận cho hai lớp đầu vào**

Với $f\in C(I)$ ta có $\|Vf-V_hf\|_\infty\le3h\|f\|_\infty/2$. Nếu $f\in C^1(I)$ thì $\|Vf-V_hf\|_\infty\le5h^2\|f'\|_\infty/8$.

**Chứng minh.**

**Trọng số tại nút.** Theo [Hệ quả 7.1](#cor-column),

$
\begin{aligned}
(VQ_h f)(t_i)&=\sum_j p_{ji}F_j[f]=\int_I w_i(s)f(s)\,\mathrm ds,\\
w_i(s)&=\sum_j(p_{ji}/m_j)A_j(s),\qquad\\
d_i(s)=\mathbf1_{[a,t_i]}(s)-w_i(s).
\end{aligned}
$

Ta có $w_1=0$, $w_n=1$ nên $d_1=d_n=0$ hầu khắp nơi. Khi $1<i<n$,

$
w_i=\sum_{j<i}A_j+\tfrac12 A_i,\qquad
d_i(s)=\begin{cases}
\tfrac12 A_i(s)&s\le t_i,\\
-\tfrac12 A_i(s)&s>t_i.
\end{cases}
$

Đổi $x=|s-t_i|$ cho

$
\begin{aligned}
\int_I d_i&=\tfrac12\int_0^h(1-x/h)\,\mathrm dx-\tfrac12\int_0^h(1-x/h)\,\mathrm dx=0,\\
\|d_i\|_1&=\int_0^h(1-x/h)\,\mathrm dx=h/2 .
\end{aligned}
$

**Triệt tiêu hạng hằng.** Đặt $e_i=(Vf-VQ_h f)(t_i)$. Với mọi $i$,

$
\begin{aligned}
|e_i|&=\left|\int_I d_i(s)f(s)\,\mathrm ds\right|\le\tfrac h2\|f\|_\infty,\\
|e_i|&=\left|\int_I d_i(s)(f(s)-f(t_i))\,\mathrm ds\right|\\
&\le\omega_f(h)\|d_i\|_1\le\tfrac h2\omega_f(h).
\end{aligned}
$

Đây là cơ chế triệt tiêu trong đánh giá tích phân, xem (9.6) [[perfilieva2003reef](../references.md#ref-perfilieva2003reef), p. 282].

**Từ nút đến toàn đoạn.** Vì $V_h=\Pi_h VQ_h$, theo [Mệnh đề 3.5](03-approximation.md#prp-nodal),

$
\begin{aligned}
Vf-V_hf&=(Vf-\Pi_h Vf)+\Pi_h(Vf-VQ_h f),\\
\|Vf-V_hf\|_\infty&\le\|Vf-\Pi_h Vf\|_\infty+\max_i|e_i|.
\end{aligned}
$

Với $f$ liên tục, $|Vf(x)-Vf(y)|\le|x-y|\|f\|_\infty$. Nội suy là tổ hợp lồi của hai giá trị cách điểm xét không quá $h$, nên

$
\|Vf-V_hf\|_\infty\le h\|f\|_\infty+(h/2)\|f\|_\infty=3h\|f\|_\infty/2.
$

Nếu $f\in C^1$, dùng $(Vf)''=f'$ trong [Định lý 3.1](03-approximation.md#thm-interpolation) và $\omega_f(h)\le h\|f'\|_\infty$,

$
\|Vf-V_hf\|_\infty\le h^2\|f'\|_\infty/8+(h^2/2)\|f'\|_\infty
=5h^2\|f'\|_\infty/8.
$

$\square$

**Một cách khác để chặn hai hạng của phân rã ban đầu.** Với $t$ trong ô, phần tăng thêm của $V(f-Q_h f)$ từ đầu ô bị chặn bởi $h\omega_f(2h)$, hoặc $2h\|f\|_\infty$. Trên mỗi ô, độ dốc của $Q_h f$ không vượt $2\|f\|_\infty/h$. Với $f$ Lipschitz, hai giá trị trung bình kề nhau khác nhau không quá $3Lh$ vì mọi cặp điểm trên hai giá cách nhau không quá $3h$. Do đó hạng nội suy của $VQ_h f$ lần lượt bị chặn bởi $h\|f\|_\infty/4$ hoặc $3Lh^2/8$. Ta đã chứng minh chặn bậc một theo chuẩn toán tử, bậc hai trên mỗi hàm Lipschitz cố định.

<a id="exm-kernel-lower"></a>

**Ví dụ 7.2 · Đổi hàm theo lưới làm thay đổi bậc**

Trên $[0,1]$ lấy $f_h(s)=\min(s/h,1)$, $n\ge3$. Tích phân nửa nón cho $F_1=1/3$. Trên nón thứ hai, sườn trái đóng góp $h\int_0^1 x^2\,\mathrm dx=h/3$, sườn phải đóng góp $h/2$, chia $h$ được $F_2=5/6$. Vậy $V_h f_h(h)=7h/12$ trong khi $Vf_h(h)=h/2$. Vì $\|f_h\|_\infty=1$, sai số chuẩn toán tử ít nhất $h/12$. Hằng Lipschitz của $f_h$ là $1/h$, tăng khi lưới mịn. Đây là lý do không thể bỏ điều kiện chung trên đạo hàm trong cận thứ hai.

## Hình thang trên dữ liệu đã làm trơn

<a id="prp-trap-matrix"></a>

**Mệnh đề 7.3 · Hình thang trên các thành phần F**

Gọi $w_{ji}$ là trọng số nút $i$ của quy tắc hình thang trên $[a,t_j]$, đặt bằng 0 nếu $i>j$ hoặc $j=1$. Khi đó

$
W=P^T,\qquad (V_h f)(t_j)=\sum_i w_{ji}F_i[f].
$

Với $f=1$ công thức chính xác. Với $f(t)=t$ sai số $(V_h f-V f)(t_j)$ bằng $h^2/6$ tại nút trong và bằng 0 tại hai biên.

**Chứng minh.**

Với mọi vectơ $\mathbf c$, cộng hình thang trên $j-1$ ô và dùng [Hệ quả 7.1](#cor-column),

$
(W\mathbf c)_j=\tfrac h2\sum_{k=1}^{j-1}(c_k+c_{k+1})=\sum_i p_{ij}c_i=(P^T\mathbf c)_j.
$

Thay $\mathbf c=F_h f$ thu được công thức. Với $f=1$, tổng trọng số là $t_j-a$. Với $f(t)=t$, hình thang chính xác trên dữ liệu nút và [Bổ đề 4.3](04-f-transform-1d.md#lem-moments) cho

$
\begin{aligned}
(V_hf-Vf)(t_j)&=\sum_i w_{ji}(F_i[f]-t_i)\\
&=\tfrac h3(w_{j1}-w_{jn}).
\end{aligned}
$

Hiệu trong ngoặc bằng $h/2$ khi $1<j<n$, bằng 0 khi $j=1,n$.

$\square$

<a id="exm-check-vh"></a>

**Ví dụ 7.3 · Kiểm tra bằng ba nút**

Với $f=t$ và $h=1/2$, vectơ $F_hf=(1/6,1/2,5/6)^T$. Nhân $P_3^T$ được $(0,1/6,1/2)^T$. Tích phân thật ở nút giữa là $1/8$, chênh $1/24=h^2/6$. Tổng ở hàng cuối đúng dù cả hai mẫu biên đều sai.

![H7.6 · Đồ thị tích phân và sai số của cos và hàm đồng nhất. Với hàm đồng nhất, sai số tại các nút trong bằng nhau.](../assets/figs/ch07_fig06_vh_vs_v.svg)

## Ma trận Gram và tích hai nón

<a id="lem-gram"></a>

**Bổ đề 7.1 · Tích phân của tích hai nón**

Các tích phân của hàm cơ sở thỏa bảng sau.

| Tích phân trên $I$ | Nút trong | Nút biên |
|---|---:|---:|
| $\int A_i^2$ | $2h/3$ | $h/3$ |
| $\int \lvert A_i-A_i^2\rvert$ | $h/3$ | $h/6$ |

Với $1\le i<n$, $\int A_iA_{i+1}=h/6$. Khi $|i-j|>1$, $A_i A_j=0$. Ngoài ra

$
\int_a^{t_j}A_i^2=
\begin{cases}
0&j<i\text{ hoặc }i=j=1,\\
h/3&j=i>1\text{ hoặc }j>i=1,\\
2h/3&j>i>1.
\end{cases}
$

**Chứng minh.**

Trên một sườn, đổi biến $x=A_i(s)$ và đảo hai cận nếu cần. Do $0\le A_i\le1$,

$
\begin{aligned}
\int_{\text{sườn}} A_i^2&=h\int_0^1 x^2\,\mathrm dx=h/3,\\
\int_{\text{sườn}}|A_i-A_i^2|&=h\int_0^1(x-x^2)\,\mathrm dx=h(1/2-1/3)=h/6.
\end{aligned}
$

Trên ô chung $A_{i+1}=1-A_i$, nên tích phân tích bằng $h/6$. Hai nón không kề nhau có tích bằng 0. Mỗi sườn đầy đủ trong $[a,t_j]$ đóng góp $h/3$ vào tích phân bình phương, tức là

$
\int_a^{t_j}A_i^2=\tfrac h3\bigl(\mathbf1_{\{i>1,\ j\ge i\}}+\mathbf1_{\{j>i\}}\bigr).
$

Khi $i=j=1$ cả hai chỉ thị bằng 0. Đây là trường hợp khoảng rỗng cần xét khi đọc Corollary 5(3).

$\square$

Đây là ý nghĩa $L^1$ của Lemma 4, Corollary 4–5. Tại trung điểm, $A_i-A_i^2=1/4$. Cộng riêng các sai lệch đường chéo trên cả lưới cho $(n-1)h/3=\ell/3$. Vậy việc bỏ mọi tích chéo rồi coi mọi sai số là nhỏ đòi thêm lập luận.

Ma trận Gram $G^A_{ij}=\int_I A_iA_j$ có ba đường chéo và tổng hàng $\int_I A_i\sum_jA_j=m_i$. Thay nó bằng đường chéo $(m_i)$ gọi là **gộp khối lượng**. Việc giữ tổng hàng giúp nhận ra sự bù trừ bị mất khi đánh giá từng tích riêng.

<a id="exm-lump"></a>

**Ví dụ 7.4 · Trước và sau gộp**

Với ba nút,

$
G^A=\frac h6\begin{pmatrix}2&1&0\\1&4&1\\0&1&2\end{pmatrix},
\qquad D=\frac h6\operatorname{diag}(3,6,3).
$

Ta có $(D-G^A)\mathbf1=0$. Nhưng với $\mathbf c=(1,0,1)^T$ thì $(D-G^A)\mathbf c=h(1,-2,1)^T/6$. Bảo toàn hằng chưa đủ để khẳng định hai toán tử trùng nhau.

![H7.5 · Ma trận Gram trước và sau gộp khối lượng. Diện tích chênh giữa nón và bình phương phụ thuộc h, còn chiều cao cực đại bằng ¼.](../assets/figs/ch07_fig05_gram_lumping.png)

<a id="buoi-7-2"></a>

## Dựng ma trận khi có hạt nhân

Thay lần lượt hàm và hạt nhân bằng các tái tạo, ta có tại nút $t_i$ tổng $\sum_{m,j} K_{im}c_j\int_a^{t_i} A_m A_j$. Quy tắc gộp thay $A_mA_j$ bằng $\delta_{mj} A_j$, cho $\sum_j K_{ij}p_{ji}c_j$. Đây là hai phép xấp xỉ riêng. Có thể đo bước thứ hai trực tiếp trên một ô.

<a id="prp-product-error"></a>

**Mệnh đề 7.4 · Sai số khi thay tích bằng nội suy các tích**

Với $K_{ij}=F_{ij}[k]$, đặt $\mathbf c=F_h f$. Ở $t_i$, hạt nhân tái tạo theo $s$ là $\sum_j K_{ij}A_j(s)$. Trên một ô $[t_j,t_{j+1}]$ tích của hai nội suy trừ nội suy của các tích bằng đúng

$
-\theta(1-\theta)(K_{i,j+1}-K_{ij})(c_{j+1}-c_j).
$

**Chứng minh.**

Đặt $a=K_{ij}$, $b=c_j$, $p=K_{i,j+1}-a$, $q=c_{j+1}-b$. Hiệu cần tính là

$
\begin{aligned}
&(a+\theta p)(b+\theta q)-[(1-\theta)ab+\theta(a+p)(b+q)]\\
&=ab+\theta(aq+bp)+\theta^2pq-ab-\theta(aq+bp+pq)\\
&=(\theta^2-\theta)pq=-\theta(1-\theta)pq .
\end{aligned}
$

$\square$

Khai triển hai ngoặc affine cho công thức này. Nếu $k$ Lipschitz theo $s$ với hằng $L_s$ đều theo $t$, hiệu hệ số hạt nhân không vượt $3L_sh$. Hiệu $c$ không vượt $2\|f\|_\infty$. Tổng tích phân sai lệch trên tối đa $\ell/h$ ô không vượt $\ell L_s h\|f\|_\infty$, vì mỗi ô có hệ số $h/6$. Với $f$ Lipschitz thay $2\|f\|_\infty$ bằng $3L_fh$. Cách này giữ sự bù trừ giữa các tích.

<a id="def-hadamard"></a>

**Định nghĩa 7.3 · Ma trận toán tử với hạt nhân**

Thay tích bằng nội suy các tích, rồi tích phân đến $t_i$, ta được $\sum_j p_{ji}K_{ij}c_j$. Tích Hadamard (*Hadamard product*) nhân từng phần tử cùng vị trí. Nội suy các đầu ra cho

$
M_h=K\odot P^T,\quad V_{k,h}=R_hM_hF_h,\quad
(V_{k,h}f)(t)=\mathbf c^T(K^T\odot P)\mathbf A(t).
$

Hàng $1\times n$ nhân ma trận $n\times n$ rồi cột $n\times1$ cho vô hướng. Đây là cách dẫn xuất (31), (35) theo Theorem 2 và Definition 8. Khi $k=1$ thì $K$ toàn số 1 nên trở về $V_h$.

![H7.2 · Bốn ma trận của nhân t trừ s. Hình dạng tam giác đến từ P chuyển vị, độc lập với dấu của hạt nhân.](../assets/figs/ch07_fig02_p_matrix.png)

## Cấu trúc tam giác của tích Hadamard

<a id="prp-causal"></a>

**Mệnh đề 7.5 · Vị trí phần tử khác 0 và chiều tác động**

Với $P$ của [Định nghĩa 7.1](#def-operational), $M_h=K\odot P^T$ là ma trận tam giác dưới với hàng đầu bằng 0, bất kể dấu hay tính đối xứng của $K$.

**Chứng minh.**

Theo [Hệ quả 7.1](#cor-column),

$
\begin{aligned}
[(K^T\odot P)^T]_{ij}&=K_{ij}p_{ji}=(M_h)_{ij},\\
(M_h)_{ij}&=0\quad(i=1\ \text{hoặc}\ j>i),\qquad (M_h)_{ii}=hK_{ii}/2\quad(i>1),\\
(M_h\mathbf c)_i&=\tfrac h2 K_{i1}c_1+h\sum_{j=2}^{i-1}K_{ij}c_j+\tfrac h2K_{ii}c_i\quad(i>1).
\end{aligned}
$

Do đó $m$ hàng đầu chỉ phụ thuộc $m$ hệ số đầu (T5).

$\square$

## Sai số theo chuẩn toán tử

<a id="thm-kernel"></a>

**Định lý 7.1 · Chặn đều trên quả cầu đơn vị**

Cho $k\in C(I^2)$, $M=\|k\|_\infty$. Khi dùng cùng lưới cho hai biến,

$
\|V_k-V_{k,h}\|\le
\ell\{\omega_k(h,2h)+\omega_k(h,0)\}+\tfrac32 Mh.
$

**Chứng minh.**

Cố định $\|f\|_\infty\le1$. Dùng $w_i,d_i$ trong chứng minh [Mệnh đề 7.2](#prp-vh-error) và đặt $b_{ij}(s)=p_{ji}A_j(s)/m_j$. Ta có $b_{ij}\ge0$, $\sum_j b_{ij}=w_i\le1$. Khai triển tại nút,

$
\begin{aligned}
(V_{k,h} f)(t_i)&=\sum_j p_{ji}K_{ij}F_j[f]=\int_I f(s)\sum_j b_{ij}(s)K_{ij}\,\mathrm ds,\\
(V_k f-V_{k,h}f)(t_i)&=\int_I f(s)k(t_i,s)d_i(s)\,\mathrm ds\\
&\quad+\int_I f(s)\sum_j b_{ij}(s)[k(t_i,s)-K_{ij}]\,\mathrm ds.
\end{aligned}
$

**Hai hạng tại nút.** Nếu $b_{ij}(s)>0$, mọi $(\xi,\eta)$ trong giá của $A_i A_j$ theo hai biến thỏa $|\xi-t_i|\le h$ và $|\eta-s|\le|\eta-t_j|+|t_j-s|\le2h$. Theo tính dương của $F_{ij}$,

$
\begin{aligned}
|k(t_i,s)-K_{ij}|&\le F_{ij}[|k(t_i,s)-k(\cdot,\cdot)|]\le\omega_k(h,2h),\\
|(V_k f-V_{k,h}f)(t_i)|&\le M\|d_i\|_1+\omega_k(h,2h)\int_I w_i(s)\,\mathrm ds\\
&\le Mh/2+\ell\omega_k(h,2h).
\end{aligned}
$

**Hạng nội suy.** Với $0\le y-x\le h$, tách hai tích phân như ở [Mệnh đề 6.2](06-volterra.md#prp-volterra-compact),

$
\begin{aligned}
|V_kf(y)-V_kf(x)|&\le\int_a^x |k(y,s)-k(x,s)|\,\mathrm ds+\int_x^y M\,\mathrm ds\\
&\le\ell\omega_k(h,0)+Mh.
\end{aligned}
$

Áp dụng cận này cho hai đầu ô chứa $t$ và lấy tổ hợp lồi. Vì $V_{k,h}f\in S_h$, theo [Mệnh đề 3.5](03-approximation.md#prp-nodal),

$
\begin{aligned}
\|V_kf-V_{k,h}f\|_\infty&\le\|V_kf-\Pi_h V_kf\|_\infty+\max_i|(V_kf-V_{k,h}f)(t_i)|\\
&\le\ell\omega_k(h,0)+Mh+Mh/2+\ell\omega_k(h,2h).
\end{aligned}
$

Lấy supremum theo $\|f\|_\infty\le1$ cho cận chuẩn toán tử.

$\square$

**Thử trên hình.** Chọn một trong hai hàm thử. Tăng $N$ gấp đôi và theo dõi tỉ số sai số với $h$. Mô phỏng minh họa cận dưới, còn cận trên cần cả ba bước vừa chứng minh.

**Dự đoán.** Với hàm thử phụ thuộc $h$, giảm $h$ có làm giá trị tại $s=h$ giảm không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Phân biệt sai số trên một hàm cố định với supremum trên cả quả cầu.

Với hạt nhân Lipschitz, [Định lý 7.1](#thm-kernel) cho cận $O(h)$. Chèn $V_k f$ giữa hai xấp xỉ $Q_hV_k f$ và $V_{k,h} f$, ta được hội tụ cho từng $f$ liên tục. Để so sánh $V_kQ_h f$ và $Q_hV_k f$, dùng thêm $\|V_k\|\|Q_h f-f\|$. Khi đọc (23), (36), (42) hãy kiểm tra có đang lấy supremum theo cả hàm đầu vào hay không.

## Tính tay một hàng có hạt nhân

<a id="exm-finalrow"></a>

**Ví dụ 7.5 · Sai số hàng cuối với nhân tuyến tính**

Chọn ba nút $0,1/2,1$ và $k(t,s)=t-s$. Theo chương hai biến, $K_{31}=2/3$, $K_{32}=1/3$, $K_{33}=0$. Cột cuối $P_3$ bằng $(1/4,1/2,1/4)^T$. Nhân phần tử tương ứng cho hàng cuối $M_h$ là $(1/6,1/6,0)$. Với $f=1$ thì $\mathbf c=(1,1,1)^T$. Tổng hàng cho $(V_{k,h}1)(1)=1/3$, trong khi $(V_k1)(1)=\int_0^1(1-s)\,\mathrm d s=1/2$. Chênh lệch $-1/6$ xuất hiện dù ta tính tích phân từng thành phần chính xác.

Có thể dự đoán cả họ lưới. Ở hàng cuối, $K_{nj}=b-h/3-(t_j+\mu_{j1})$ trên đoạn đơn vị. Trọng số $p_{jn}=m_j$ tích phân đúng nội suy của hàm affine $b-s$, và $\sum_j m_j\mu_{j1}=0$ do hai biên trái dấu. Vì $\sum_j m_j=1$, sai số có dấu là $-h/3$ cho mọi lưới. Khác với ví dụ hàm $f_h$ dùng để thử chuẩn toán tử, ở đây đầu vào và hạt nhân **đều cố định và trơn**. Đây là ảnh hưởng của lấy trung bình theo biến đầu ra $t$ ở biên.

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Dựng lại $P_3,P_5$ từ hình, thử $i=j=1$. Với $k=t-s$, tự tính hàng thứ hai $M_h$ và so với hàng cuối vừa tính.
2. Tìm $f$ để $\Pi_h Vf$ trùng $V_h f$ tại mọi nút nhưng $Q_h Vf$ khác ở biên. Xác định vai trò của giá trị tuyệt đối trong chứng minh (36). Ánh xạ $f\mapsto |Tf|$ có tuyến tính không?

3. Đọc Mục 3–4 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 6-15]. Dùng công thức tích trên một ô giải thích tại sao hai chặn $L^1$ của (27)–(28) riêng rẽ chưa cho tốc độ ở (36). Thay $n$ bằng $2n-1$ và theo dõi $p_{ii}$.
4. Vì sao $p_{i1}=0$ với mọi $i$?

5. Dựng $P$ với $n=4$ theo đơn vị $h/2$.
6. Chứng minh $\sum_i p_{ij}=t_j-a$ từ định nghĩa.

7. Khi $k=1$, ma trận nào tác động lên vectơ cột?
8. Tính $\int A_i^2$ ở nút trong và nút đầu.

9. Tính $\max A_i A_{i+1}$ trên ô chung.
10. Kiểm tra $V_h1=V1$ tại mọi điểm, kể cả ngoài nút.

11. **Tự dẫn xuất.** Với $a=0$, tính $V_ht$ tại nút trong.
12. Trong bài trên, tại nút cuối vì sao sai lệch biến mất?

13. Cho $k(t,s)=a(t)b(s)$. Viết $M_h$ dưới dạng tích ba ma trận.
14. Chứng minh $\|M_h\|_\infty\le\ell\|k\|_\infty$ và chỉ ra khi đạt dấu bằng.

[Đối chiếu bài 1–14](../appendices/solutions.md#ma-tran)

<a id="luyen-07"></a>

### Lập ma trận và ước lượng phần tích

15. **Từ nón tới ma trận.** Trên $[0,3]$ với bốn nút và $\mathbf c=(1,2,0,4)^T$, tính $P^T\mathbf c$ rồi kiểm tra bằng diện tích.
16. **Sai số của một sườn.** Với $h=1/4$, ở trung điểm sườn trái của nón trong, tính $VA_i$, giá trị nội suy và chênh lệch.
17. **Nhân tách biến.** Cho $k=ts$ và ba nút trên đoạn đơn vị. Tính hai hàng khác 0 của $M_h$ và nhân với vectơ toàn 1.
18. **Đo phần bị gộp.** Trên ô dài $0{,}2$ cho hai cặp giá trị đầu cuối $(2,5)$ và $(4,1)$. Tính hiệu tích hai nội suy trừ nội suy của tích ở trung điểm và sau tích phân.
19. **Cận có bậc hai.** Nếu $f\in C^1$ trên đoạn đơn vị và $\|f'\|_\infty\le4$, tìm số ô đủ để $\|Vf-V_hf\|_\infty\le10^{-3}$.

[Đối chiếu bài 15–19](../appendices/solutions.md#loi-07)
